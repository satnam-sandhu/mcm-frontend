import {
  type HTMLAttributes,
  type DetailedHTMLProps,
  type DOMAttributes,
  useEffect,
  useContext,
  useState,
  useCallback,
  useReducer,
  useMemo
} from 'react';
import { useParams } from 'react-router';
import ZoomVideo, {
  type VideoPlayerContainer,
  type VideoPlayer,
  ConnectionState,
  ReconnectReason
} from '@zoom/videosdk';
import { message, Modal } from 'antd';
import 'antd/dist/antd.min.css';
import produce from 'immer';
import Home from './feature/home/home';
import Video from './feature/video/video';
import VideoSingle from './feature/video/video-single';
import VideoAttach from './feature/video/video-attach';
import Preview from './feature/preview/preview';
import ZoomContext from './context/zoom-context';
import ZoomMediaContext from './context/media-context';
import LoadingLayer from './component/loading-layer';
import Chat from './feature/chat/chat';
import Command from './feature/command/command';
import Subsession from './feature/subsession/subsession';
import type { MediaStream, ChatClient, Participant } from './index-types';
import './App.css';
import { isAndroidBrowser } from './utils/platform';
import { useParticipantsChange } from './feature/video/hooks/useParticipantsChange';
import _ from 'lodash';
import useAuth from 'pages/Auth/context/Authentication';
import { socket } from 'pages/Auth/context/Authentication';
import ChatContext from './context/chat-context';
import VideoNonSAB from './feature/video/video-non-sab';

type CustomElement<T> = Partial<T & DOMAttributes<T> & { children: any }>;

interface AppProps {
  meetingArgs: {
    sdkKey: string;
    topic: string;
    signature: string;
    name: string;
    password?: string;
    webEndpoint?: string;
    enforceGalleryView?: string;
    enforceVB?: string;
    customerJoinId?: string;
    lang?: string;
    useVideoPlayer?: string;
  };
  isMutedInit?: boolean;
  isStartedVideoInit?: boolean;
}
const mediaShape = {
  audio: {
    encode: false,
    decode: false
  },
  video: {
    encode: false,
    decode: false
  },
  share: {
    encode: false,
    decode: false
  }
};
const mediaReducer = produce((draft, action) => {
  switch (action.type) {
    case 'audio-encode': {
      draft.audio.encode = action.payload;
      break;
    }
    case 'audio-decode': {
      draft.audio.decode = action.payload;
      break;
    }
    case 'video-encode': {
      draft.video.encode = action.payload;
      break;
    }
    case 'video-decode': {
      draft.video.decode = action.payload;
      break;
    }
    case 'share-encode': {
      draft.share.encode = action.payload;
      break;
    }
    case 'share-decode': {
      draft.share.decode = action.payload;
      break;
    }
    case 'reset-media': {
      Object.assign(draft, { ...mediaShape });
      break;
    }
    default:
      break;
  }
}, mediaShape);

declare global {
  interface Window {
    webEndpoint: string | undefined;
    zmClient: any | undefined;
    mediaStream: any | undefined;
    crossOriginIsolated: boolean;
    ltClient: any | undefined;
    logClient: any | undefined;
  }
  namespace JSX {
    interface IntrinsicElements {
      ['video-player']: DetailedHTMLProps<HTMLAttributes<VideoPlayer>, VideoPlayer> & { class?: string };
      ['video-player-container']: CustomElement<VideoPlayerContainer> & { class?: string };
    }
  }
}

function App(props: AppProps) {
  const {
    meetingArgs: {
      sdkKey,
      topic,
      signature,
      name,
      password,
      webEndpoint: webEndpointArg,
      enforceGalleryView,
      enforceVB,
      customerJoinId,
      lang,
      useVideoPlayer
    },
    isMutedInit,
    isStartedVideoInit
  } = props;
  const [audioEncode, setAudioEncode] = useState(false);
  const [audioDecode, setAudioDecode] = useState(false);
  const [loading, setIsLoading] = useState(true);
  const [loadingText, setLoadingText] = useState('');
  const [isFailover, setIsFailover] = useState<boolean>(false);
  const [status, setStatus] = useState<string>('closed');
  const [mediaState, dispatch] = useReducer(mediaReducer, mediaShape);
  const [mediaStream, setMediaStream] = useState<MediaStream | null>(null);
  const [chatClient, setChatClient] = useState<ChatClient | null>(null);
  const [isSupportGalleryView, setIsSupportGalleryView] = useState<boolean>(true);
  const [participants, setParticipants] = useState<Participant[]>([]);

  const { id } = useParams();

  const {
    state: { currentPortal: userType, user: userData },
  } = useAuth();

  const zmClient = useContext(ZoomContext);

  useParticipantsChange(zmClient, (payload) => {
    console.log('Participants: ', payload);
    setParticipants(payload);
  });

  let webEndpoint: any;
  if (webEndpointArg) {
    webEndpoint = webEndpointArg;
  } else {
    webEndpoint = window?.webEndpoint ?? 'zoom.us';
  }
  const mediaContext = useMemo(() => ({ ...mediaState, mediaStream }), [mediaState, mediaStream]);
  const galleryViewWithoutSAB = Number(enforceGalleryView) === 1 && !window.crossOriginIsolated;
  const vbWithoutSAB = Number(enforceVB) === 1 && !window.crossOriginIsolated;
  const galleryViewWithAttach = Number(useVideoPlayer) === 1 && (window.crossOriginIsolated || galleryViewWithoutSAB);

  if (galleryViewWithAttach) {
    console.log({
      galleryViewWithAttach,
      use: '<video-player-container> video tag render video',
      doc: 'https://marketplacefront.zoom.us/sdk/custom/web/modules/Stream.html#attachVideo'
    });
  } else {
    console.log({
      galleryViewWithAttach,
      use: '<canvas>',
      doc: 'https://marketplacefront.zoom.us/sdk/custom/web/modules/Stream.html#startVideo'
    });
  }

  useEffect(() => {
    if (userType === 'coachee') {
      const payload = {
        userId: userData?._id,
        msg: { meetingId: id },
      };
      socket.emit('disconnectMeeting', payload);
    }
  }, [userData?._id]);

  useEffect(() => {
    const init = async () => {
      await zmClient.init('en-US', `${window.location.origin}/lib`, {
        webEndpoint,
        enforceMultipleVideos: galleryViewWithoutSAB,
        enforceVirtualBackground: vbWithoutSAB,
        stayAwake: true,
        patchJsMedia: true,
        leaveOnPageUnload: false
      });
      try {
        setLoadingText('Joining the session...');
        await zmClient.join(topic, signature, name, password);

        const stream = zmClient.getMediaStream();
        setMediaStream(stream);

        const chatClient = zmClient.getChatClient();
        setChatClient(chatClient);

        var isSafari = (window as any)['safari'] !== undefined;
        if (!isSafari) {
          try {
            await stream.startAudio();
            if (isMutedInit) {
              await stream.muteAudio();
            }
          } catch (audioErr) {
            console.warn('Audio initialization error:', audioErr);
          }
          try {
            if (isStartedVideoInit) {
              await stream.startVideo();
            } else {
              await stream.stopVideo();
            }
          } catch (videoErr) {
            console.warn('Video initialization error:', videoErr);
          }
        }
        setIsSupportGalleryView(stream.isSupportMultipleVideos() && !isAndroidBrowser());
        setIsLoading(false);
      } catch (e: any) {
        console.error('Failed to join session:', e);
        setIsLoading(false);
        message.error(e.reason || 'Failed to join session');
      }
    };
    init();
    return () => {
      if (zmClient.getSessionInfo()?.isInMeeting) {
        ZoomVideo.destroyClient();
      }
    };
  }, [
    sdkKey,
    signature,
    zmClient,
    topic,
    name,
    password,
    webEndpoint,
    galleryViewWithoutSAB,
    customerJoinId,
    lang,
    vbWithoutSAB,
    isMutedInit,
    isStartedVideoInit
  ]);

  const onConnectionChange = useCallback(
    (payload: any) => {
      if (payload.state === ConnectionState.Reconnecting) {
        setIsLoading(true);
        setIsFailover(true);
        setStatus('connecting');
        const { reason, subsessionName } = payload;
        console.log('Payload Status', payload);
        if (reason === ReconnectReason.Failover) {
          setLoadingText('Session Disconnected,Try to reconnect');
        } else if (
          reason === ReconnectReason.JoinSubsession ||
          reason === ReconnectReason.MoveToSubsession
        ) {
          setLoadingText(`Joining ${subsessionName}...`);
        } else if (reason === ReconnectReason.BackToMainSession) {
          setLoadingText('Returning to Main Session...');
        }
      } else if (payload.state === ConnectionState.Connected) {
        setStatus('connected');
        if (isFailover) {
          setIsLoading(false);
        }
        window.zmClient = zmClient;
        window.mediaStream = zmClient.getMediaStream();
        console.log('getSessionInfo', zmClient.getSessionInfo());
      } else if (payload.state === ConnectionState.Closed || payload.state === ConnectionState.Fail) {
        setStatus('closed');
        dispatch({ type: 'reset-media' });
        if (payload.state === ConnectionState.Fail) {
          Modal.error({
            title: 'Join meeting failed',
            content: `Join meeting failed. reason:${payload.reason ?? ''}`
          });
        }
        if (payload.reason === 'ended by host') {
          Modal.warning({
            title: 'Meeting ended',
            content: 'This meeting has been ended by host',
          });
        }
      }
    },
    [isFailover, zmClient]
  );

  const onMediaSDKChange = useCallback((payload: any) => {
    const { action, type, result } = payload;
    if (type === 'audio' && result === 'success') {
      if (action === 'encode') {
        setAudioEncode(true);
      } else if (action === 'decode') {
        setAudioDecode(true);
      }
    }

    dispatch({ type: `${type}-${action}`, payload: result === 'success' });
  }, []);

  useEffect(() => {
    if (audioDecode && audioEncode) {
      var isSafari = (window as any)['safari'] !== undefined;
      if (isSafari) {
        if (audioEncode && audioDecode) {
          mediaStream?.startAudio();
          if (isMutedInit) {
            mediaStream?.muteAudio();
          }
          if (isStartedVideoInit) {
            mediaStream?.startVideo();
          } else {
            mediaStream?.stopVideo();
          }
        } else {
          console.log('Safari audio encoding and decoding have not finished');
        }
      } else {
        mediaStream?.startAudio();
        if (isMutedInit) {
          mediaStream?.muteAudio();
        }
        if (isStartedVideoInit) {
          mediaStream?.startVideo();
        } else {
          mediaStream?.stopVideo();
        }
      }
    }
  }, [audioDecode, audioEncode, mediaStream, isMutedInit, isStartedVideoInit]);

  const onDialoutChange = useCallback((payload: any) => {
    console.log('onDialoutChange', payload);
  }, []);

  const onAudioMerged = useCallback((payload: any) => {
    console.log('onAudioMerged', payload);
  }, []);

  useEffect(() => {
    zmClient.on('connection-change', onConnectionChange);
    zmClient.on('media-sdk-change', onMediaSDKChange);
    zmClient.on('dialout-state-change', onDialoutChange);
    zmClient.on('merged-audio', onAudioMerged);

    return () => {
      zmClient.off('connection-change', onConnectionChange);
      zmClient.off('media-sdk-change', onMediaSDKChange);
      zmClient.off('dialout-state-change', onDialoutChange);
      zmClient.off('merged-audio', onAudioMerged);
    };
  }, [zmClient, onConnectionChange, onMediaSDKChange, onDialoutChange, onAudioMerged]);

  console.log({ isSupportGalleryView, galleryViewWithAttach });
  return (
    <div className="App">
      {loading && <LoadingLayer content={loadingText} />}
      {!loading && (
        <ZoomMediaContext.Provider value={mediaContext}>
          <ChatContext.Provider value={chatClient}>
            {participants.length <= 2 ? (
              <VideoSingle />
            ) : isSupportGalleryView ? (
              galleryViewWithAttach ? <VideoAttach /> : <Video />
            ) : galleryViewWithoutSAB ? (
              <VideoNonSAB />
            ) : (
              <VideoSingle />
            )}
          </ChatContext.Provider>
        </ZoomMediaContext.Provider>
      )}
    </div>
  );
}

export default App;
