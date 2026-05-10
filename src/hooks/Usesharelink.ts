import type { BiodataState } from '../types';

import {
  collection,
  addDoc,
  doc,
  getDoc,
} from 'firebase/firestore';

import { db } from '../firebase';

export async function generateShareLink(
  biodata: BiodataState
): Promise<string> {

  const docRef = await addDoc(
    collection(db, 'biodatas'),
    biodata
  );

  return `${window.location.origin}/bio/${docRef.id}`;
}

export async function loadSharedBiodata(id: string) {

  const docRef = doc(db, 'biodatas', id);

  const snapshot = await getDoc(docRef);

  if (!snapshot.exists()) {
    return null;
  }

  return snapshot.data();
}