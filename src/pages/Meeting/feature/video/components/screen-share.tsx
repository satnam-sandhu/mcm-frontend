import { Button, Tooltip } from 'antd';
import classNames from 'classnames';
import { IconFont } from '../../../component/icon-font';
import { LockOutlined, UnlockOutlined, UpOutlined, CheckOutlined } from '@ant-design/icons';
import { SharePrivilege } from '@zoom/videosdk';
import { getAntdDropdownMenu, getAntdItem } from './video-footer-utils';
import { useCallback } from 'react';
import { message } from 'antd';
import { ShareStatus } from '@zoom/videosdk';
import { Icon } from 'atoms';


interface ScreenShareButtonProps {
  sharePrivilege: SharePrivilege;
  isHostOrManager: boolean;
  onSharePrivilegeClick?: (privilege: SharePrivilege) => void;
  onScreenShareClick: () => void;
  disabled?: boolean;
  isStartedScreenShare: boolean;

}

interface ScreenShareLockButtonProps {
  isLockedScreenShare: boolean;
  onScreenShareLockClick: () => void;
}

const ScreenShareButton = (props: ScreenShareButtonProps) => {
  const { isStartedScreenShare, onScreenShareClick, disabled } = props;
  
  // Remove DropdownButton logic, use a single Button as in /meeting
  return (
    <Tooltip title={isStartedScreenShare ? 'Stop Screen Share' : 'Start Screen Share'} color="#ffffff55">
      <Button
        style={{ 
          borderRadius: '50%', 
          height: '50px', 
          width: '50px', 
          backgroundColor: isStartedScreenShare ? '#ff4d4f' : 'transparent',
          border: '2px solid #ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}

        onClick={onScreenShareClick}
        disabled={disabled}
      >
        <Icon
          name="shareScreen"
          width="32px"
          height="32px"
          fill="none"
          stroke="#ffffff"
          style={{ width: '30px', height: '30px', minWidth: '30px', minHeight: '30px' }}
        />
      </Button>
    </Tooltip>
  );
};

const ScreenShareLockButton = (props: ScreenShareLockButtonProps) => {
  const { isLockedScreenShare, onScreenShareLockClick } = props;
  return (
    <Tooltip title={isLockedScreenShare ? 'unlock screen share' : ' lock screen share'}>
      <Button
        className="screen-share-button"
        icon={isLockedScreenShare ? <LockOutlined /> : <UnlockOutlined />}
        // eslint-disable-next-line react/jsx-boolean-value
        ghost={true}
        shape="circle"
        size="large"
        onClick={onScreenShareLockClick}
      />
    </Tooltip>
  );
};

export { ScreenShareButton, ScreenShareLockButton };
