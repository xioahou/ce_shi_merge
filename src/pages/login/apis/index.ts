import type * as Auth from "./type"
import { request } from "@/http/axios"

/** 获取登录验证码 */
export function getCaptchaApi() {
  return request<Auth.CaptchaResponseData>({
    url: "auth/captcha",
    method: "get"
  })
}

/** 登录并返回 Token */
export function loginApi(data: Auth.LoginRequestData) {
  console.log(data)

  return Promise.resolve({
    code: 200,
    message: "登录成功",
    data: {
      token: "mock-token-1234567890abcdef"
    }
  })
}
