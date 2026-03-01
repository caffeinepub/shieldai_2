// Stub backend - no canister deployed for this frontend-only app

import type { ActorMethod } from "@dfinity/agent";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyFn = (...args: any[]) => any;
type WithOptions<F extends AnyFn> = F & {
  withOptions: (options: unknown) => F;
};

function stubMethod<Args extends unknown[], Ret>(
  fn: (...args: Args) => Promise<Ret>
): ActorMethod<Args, Ret> {
  const m = fn as unknown as ActorMethod<Args, Ret>;
  (m as unknown as { withOptions: AnyFn }).withOptions = () => fn as AnyFn;
  return m;
}

export interface backendInterface {
  _initializeAccessControlWithSecret: ActorMethod<[string], undefined>;
}

export type CreateActorOptions = {
  agentOptions?: Record<string, unknown>;
  agent?: unknown;
  processError?: (e: unknown) => never;
};

export class ExternalBlob {
  private _url?: string;
  private _bytes?: Uint8Array;

  constructor(bytes?: Uint8Array) {
    this._bytes = bytes;
  }

  static fromURL(url: string): ExternalBlob {
    const blob = new ExternalBlob();
    blob._url = url;
    return blob;
  }

  get url(): string {
    return this._url ?? "";
  }

  onProgress(_progress: number): void {}

  async getBytes(): Promise<Uint8Array> {
    if (this._bytes) return this._bytes;
    if (this._url) {
      const res = await fetch(this._url);
      return new Uint8Array(await res.arrayBuffer());
    }
    return new Uint8Array();
  }
}

export function createActor(
  _canisterId: string,
  _uploadFile?: unknown,
  _downloadFile?: unknown,
  _options?: CreateActorOptions
): backendInterface {
  return {
    _initializeAccessControlWithSecret: stubMethod(async (_secret: string) => undefined),
  };
}
