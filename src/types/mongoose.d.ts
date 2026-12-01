declare module 'mongoose' {
  class Schema {
    constructor(
      definition: Record<string, unknown>,
      options?: { collection?: string; versionKey?: boolean },
    );
  }

  interface Model<T> {
    create(doc: T): Promise<unknown>;
  }

  interface Connection {
    model<T>(name: string, schema: Schema): Model<T>;
    close(): Promise<void>;
    on(event: 'error', listener: (error: Error) => void): this;
    once(event: 'open', listener: () => void): this;
  }

  interface Mongoose {
    Schema: typeof Schema;
    createConnection(
      uri: string,
      options?: { useNewUrlParser?: boolean; useUnifiedTopology?: boolean },
    ): Connection;
  }

  const mongoose: Mongoose;
  export = mongoose;
}
