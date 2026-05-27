import { AxiosRequestConfig } from "axios";
import packageInfo from "../../../package.json";
import { ApiInit } from "./api.types";
import { getAccessToken, getBearerToken, getUserToken } from "./getTokens";
import makeHeaders from "./makeHeaders";

const generateDefaults = (): ApiInit => {
  const headers = {};
  const accessToken = getAccessToken();
  const authToken = getBearerToken();
  const userToken = getUserToken();
  if (userToken) {
    headers["access-token"] = userToken;
  } else if (accessToken) {
    headers["access-token"] = accessToken;
  }
  if (accessToken) {
    headers["auth-token"] = authToken;
  }

  return {
    method: "GET",
    headers: {
      // Need to add logic for refresh tokens
      ...headers,
    },
  };
};
const generateApiDefaults = (): AxiosRequestConfig => {
  const headers: Record<string, string> = {};
  const accessToken = getAccessToken();
  if (accessToken) {
    headers.authorization = `Bearer ${accessToken}`;
  }

  headers["fe-version"] = packageInfo?.version;

  return {
    method: "get",
    headers: {
      ...headers,
      //["fe-version"]: packageInfo?.version,
    },
  };
};
const noTransformList = [
  "Blob",
  "ArrayBuffer",
  "FormData",
  "URLSearchParams",
  "ReadableStream",
];

function shouldStringify(body: any) {
  if (typeof body === "string") {
    return false;
  }

  if (
    body.constructor &&
    body.constructor.name &&
    noTransformList.some((proto) => body.constructor.name === proto)
  ) {
    return false;
  }

  return true;
}

export default function makeRequestInit(overrides?: ApiInit): RequestInit {
  const init = {
    ...generateDefaults(),
    ...overrides,
  };
  // Convert object to Headers object
  if (init.headers && typeof init.headers === "object") {
    init.headers = makeHeaders(init.headers as any);
  } else {
    init.headers = undefined;
  }
  // Automatically stringify body
  if (init.body && shouldStringify(init.body)) {
    init.body = JSON.stringify(init.body);
  }
  return init;
}

export const makeRequestInitt = (
  overrides: AxiosRequestConfig
): AxiosRequestConfig => {
  const init = {
    ...generateApiDefaults(),
    ...overrides,
  };
  return init;
};
