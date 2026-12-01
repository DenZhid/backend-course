import mongoose from 'mongoose';

interface UserFields {
  login: string;
  password: string;
}

type Connection = ReturnType<typeof mongoose.createConnection>;

function openConnection(url: string): Promise<Connection> {
  return new Promise((resolve, reject) => {
    const connection = mongoose.createConnection(url, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    let settled = false;

    connection.on('error', error => {
      if (!settled) {
        settled = true;
        reject(error);
      }
    });
    connection.once('open', () => {
      if (!settled) {
        settled = true;
        resolve(connection);
      }
    });
  });
}

export async function insertUser(url: string, login: string, password: string): Promise<void> {
  const connection = await openConnection(url);

  try {
    const User = connection.model<UserFields>(
      'User',
      new mongoose.Schema(
        {
          login: String,
          password: String,
        },
        { collection: 'users', versionKey: false },
      ),
    );

    await User.create({ login, password });
  } finally {
    await connection.close();
  }
}
