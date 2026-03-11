import admin from 'firebase-admin';
import dotenv from 'dotenv';

dotenv.config();

const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT || '{}');
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

import { getFirestore } from 'firebase-admin/firestore';

const db = getFirestore('ai-studio-bf429cac-e0cb-4084-8480-89dcb384ae94');

async function updateWhatsApp() {
  try {
    const usersSnapshot = await db.collection('users').where('email', '==', 'k52560815@gmail.com').get();
    if (usersSnapshot.empty) {
      console.log('User not found');
      return;
    }
    
    const userDoc = usersSnapshot.docs[0];
    
    // Set reminder time to 2 minutes from now to test it
    const now = new Date();
    now.setMinutes(now.getMinutes() + 2);
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const testTime = `${hours}:${minutes}`;

    await userDoc.ref.update({
      'settings.whatsappNumber': '+917019463464',
      'settings.remindersEnabled': true,
      'settings.reminderTime': testTime
    });
    
    console.log(`Updated user ${userDoc.id} with WhatsApp +917019463464 and reminder time ${testTime}`);
  } catch (error) {
    console.error('Error:', error);
  }
}

updateWhatsApp();
