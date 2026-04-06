"use client"
import Image from "next/image";
import { useEffect, useState } from 'react'
import { addDoc, collection, getDocs, deleteDoc, doc, updateDoc } from "firebase/firestore";
import { db } from './firebase/firebase.config';

export default function Home() {
  const [inputText, setInputText] = useState('');
  const [items, setItems] = useState<any>([]);
  useEffect(() => {
    fetchItems()
  }, [])
  const handleAdd = async () => {
    await addDoc(collection(db, 'employees'), { name: inputText })
    setInputText('');
    fetchItems();
  }
  const handleDelete = async (id: any) => {
    if (!id) return;
    await deleteDoc(doc(db, 'employees', id));
    fetchItems();
  }
  const handleEdit = async (id: any) => {
    const editValue = prompt("Enter the new value");
    if (!editValue) return;
    await updateDoc(doc(db, 'employees', id), { name: editValue })
    fetchItems();
  }
  const fetchItems = async () => {
    const snapshot = await getDocs(collection(db, 'employees'))
    setItems(snapshot.docs.map((doc) => ({ id: doc.id, name: doc.data().name })))
  }

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-
screen p-8 pb-20 gap-16 sm:p-20" >
      <h1>Employees</h1>
      <input type="text" className="border-2" value={inputText} onChange={(e) =>
        setInputText(e.target.value)} />
      <button className="border p-2" onClick={(handleAdd)}>Agregar</button>
      <ul>
        {items.map((item: any) => <li key={item.id}>{item.name}
          <button className="p-2 border bg-yellow-500 text-white cursor-pointer"
            onClick={() => { handleEdit(item.id) }}>Edit</button>
          <button className="p-2 border bg-red-500 text-white cursor-pointer"
            onClick={() => { handleDelete(item.id) }}>Delete</button>
        </li>)}
      </ul>
    </div>
  );
}