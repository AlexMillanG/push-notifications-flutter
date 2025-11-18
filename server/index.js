// Importar Firebase Admin SDK
const admin = require("firebase-admin");

// Carga del archivo de credenciales del service account
const serviceAccount = require("./serviceAccountKey.json");

// Inicializar el SDK de Firebase Admin
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

// TODO: pega aquí el token FCM que te dio la app Flutter

const deviceToken =
  "d8_Icly-Q2-r1xqnqf6Z2J:APA91bHTg4ZqnJ85UOLn9jjcc8CEbFj8b7pJgkEgXDv4zV724xIwZv16YUWrJKYPklNWiiReZ5pOFoEJoE7YZLEI8GGs30tNWaYevwOxSE4NbjPf8UsweJg";

async function sendPush() {
  const message = {
    token: deviceToken,

    notification: {
      title: "Hola desde Firebase Admin de Kevin Zúñiga",

      body: "Este es un mensaje enviado con la API v1",
    },

    data: {
      origen: "node-demo",

      tipo: "prueba",
    },
  };

  try {
    const response = await admin.messaging().send(message);

    console.log("✅ Mensaje enviado correctamente:", response);
  } catch (error) {
    console.error("❌ Error al enviar mensaje:", error);
  }
}

sendPush();
