import { Container, getContainer } from "@cloudflare/containers";

export class AppContainer extends Container {
  defaultPort = 8080;
  sleepAfter = "30m";
  envVars = {
    SESSION_SECRET: this.env.SESSION_SECRET ?? "",
    GOOGLE_CLIENT_ID: this.env.GOOGLE_CLIENT_ID ?? "",
    GOOGLE_CLIENT_SECRET: this.env.GOOGLE_CLIENT_SECRET ?? "",
    GOOGLE_CALLBACK_URL: this.env.GOOGLE_CALLBACK_URL ?? "",
    ADMIN_GOOGLE_EMAIL: this.env.ADMIN_GOOGLE_EMAIL ?? "",
    CLIENT_URL: this.env.CLIENT_URL ?? "",
  };
}

export default {
  fetch(request, env) {
    if (!env.SESSION_SECRET) return new Response("Service is being configured.", { status: 503 });
    return getContainer(env.APP_CONTAINER).fetch(request);
  },
};
