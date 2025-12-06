import { db } from '@/app/firebase/firebase.config';
import {
  deleteDoc,
  getDoc,
  getDocs,
  getFirelord,
  MetaTypeCreator,
  onSnapshot,
  query,
  setDoc,
  updateDoc,
  where,
} from 'firelordjs';
import { DeviceType } from '../types/DeviceType';

type DeviceFirestoreType = MetaTypeCreator<DeviceType, `gd-airo-2024-q4`>;
const DevicesCollectionRef = getFirelord<DeviceFirestoreType>(db, `gd-airo-2024-q4`);

export const getDevices = async () => {
  const devices = await getDocs(DevicesCollectionRef.collection()).then((snap) =>
    snap.docs.map((doc) => doc.data()),
  );
  return devices;
};

export const getDevice = async (deviceId: string) => {
  const device = await getDoc(DevicesCollectionRef.doc(deviceId)).then((snap) => snap.data());
  return device;
};

export const addDevice = async (data: Omit<DeviceType, 'id'>) => {
  const deviceRef = DevicesCollectionRef.doc(DevicesCollectionRef.collection());
  if (data.name.toLowerCase().includes('fail')) {
    throw new Error('Name includes "fail"');
  }
  const device: DeviceType = { ...data, id: deviceRef.id };
  await setDoc(deviceRef, device);
};

export const editDevice = async (device: Partial<DeviceType> & Pick<DeviceType, 'id'>) => {
  const deviceRef = DevicesCollectionRef.doc(device.id);
  await updateDoc(deviceRef, device);
};

export const deleteDevice = async (deviceId: string) => {
  const deviceRef = DevicesCollectionRef.doc(deviceId);
  await deleteDoc(deviceRef);
};

export const getUserDevices = async (userId: string) => {
  const devices = await getDocs(
    query(DevicesCollectionRef.collection(), where('ownerUid', '==', userId)),
  ).then((snap) => snap.docs.map((doc) => doc.data()));
  return devices;
};

export const subscribeToDevices = (callback: (devices: DeviceType[]) => void) => {
  const unsubscribe = onSnapshot(DevicesCollectionRef.collection(), (snapshot) => {
    const devices = snapshot.docs.map((doc) => doc.data());
    callback(devices);
  });

  return unsubscribe;
};

export const subscribeToUserDevices = (
  userId: string,
  callback: (devices: DeviceType[]) => void,
) => {
  const userDevicesQuery = query(
    DevicesCollectionRef.collection(),
    where('ownerUid', '==', userId),
  );

  const unsubscribe = onSnapshot(userDevicesQuery, (snapshot) => {
    const devices = snapshot.docs.map((doc) => doc.data());
    callback(devices);
  });

  return unsubscribe;
};
