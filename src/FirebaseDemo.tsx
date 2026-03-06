import { getFirestore } from 'firebase/firestore';
import React from 'react';

export function FirebaseDemo() {
  // getFirestore を参照するだけで firebase/firestore の import が発生する
  const _db = typeof window !== 'undefined' ? null : getFirestore;
  return <div>Firebase</div>;
}
