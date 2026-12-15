"use client"
import { signOut, useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { FaClock, FaEdit, FaTrash } from "react-icons/fa";
import { FaNoteSticky, FaPowerOff, FaUser } from "react-icons/fa6";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface Note {
    _id: string;
    title: string;
    description: string;
    color: string;
    userMail: string;
    createdAt: string;
}

export default function Notes() {
    const { data: session, status } = useSession()
    const [allNotes, setAllNotes] = useState<Note[]>([])


    const fetchAllNotes = async () => {
        const res = await fetch(`/api/notes?email=${session?.user?.email}`)
        const serverResponse = await res.json()
        setAllNotes(serverResponse)
    }

    useEffect(() => {
        if (session?.user?.email) {
            fetchAllNotes()
        }
    }, [session])

    // console.log(allNotes);
    const deleteNote = async (id: string) => {
        const res = await fetch(`/api/notes/${id}`, {
            method: 'DELETE'
        })
        toast.success("notes deleted")
        fetchAllNotes()
    }



    if (status == "loading") {
        return <p className="text-center mt-10 text-2xl">Loading ....</p>
    }


    if (status == "unauthenticated") {
        redirect('/Login')
    }
    return (
        <>
            <div className="md:mx-40 m-5">
                {/* header */}
                <div className="mb-10 flex justify-between items-center">
                    <div className="text-xl flex items-center text-blue-300"><FaNoteSticky /> <span className="ms-2">Notes</span></div>
                    <div className="text-xl flex items-center text-blue-300">
                        <p className="me-5 flex items-center"><FaUser className="me-1" />{session?.user?.name}</p>
                        <FaPowerOff onClick={() => signOut()} />
                    </div>
                </div>
                <div className=" rounded p-5 bg-gray-100">
                    <h1 className="text-4xl text-blue-600">My Notes</h1>
                    <div className="lg:grid mt-10 grid-cols-4 gap-5">

                        {
                            allNotes.length > 0 ? allNotes.map(notes => (
                                <div key={notes._id} className={`bg-${notes.color}-300 rounded-xl p-5 mt-5 lg:mt-0`}>
                                    <div className="md:flex items-center justify-between text-gray-600 mb-3">
                                        <h1 className="text-xl">{notes?.title}</h1>
                                        <Link href={`/Notes/${notes._id}`}><FaEdit /> </Link>
                                    </div>
                                    <hr className="text-gray-200 mb-3" />
                                    <p className="text-sm">{notes.description}</p>
                                    <div className="md:flex items-center justify-between text-gray-600 mt-3">
                                        <p className="text-gray-500 text-sm flex items-center"> <FaClock className="me-2" />{new Date(notes.createdAt).toLocaleDateString()}</p>
                                        <button onClick={() => deleteNote(notes._id)}><FaTrash className="text-red-600" /> </button>
                                    </div>
                                </div>)) : <p>Nothing to display</p>
                        }
                        <Link href={'/Notes/Add'} className="border border-dashed rounded-xl p-5 flex justify-center items-center flex-col mt-5 lg:mt-0">
                            <FaEdit />
                            New Note
                        </Link>
                    </div>
                </div>
            </div>

        </>
    );
}
