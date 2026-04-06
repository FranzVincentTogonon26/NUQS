"use client"

import { parseAsInteger, useQueryState } from "nuqs";
import { useEffect, useState } from "react"

type Post = {
    id: number;
    title: string;
    body: string;
}

const LIMIT = 5;

export default function PostPage(){

    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);

    const [page, setPage] = useQueryState("page", parseAsInteger.withDefault(1))
    const [search, setSerach] = useQueryState("search", {
        defaultValue: ""
    })

    useEffect( () => {
        async function loadPost(){
            setLoading(true)

            const res = await fetch(`https://jsonplaceholder.typicode.com/posts?_limit=${LIMIT}&_page=${page}&q=${search}`)
            const data = await res.json();

            setPosts(data)
            setLoading(false)

        }

        loadPost()

    }, [page, search])

    return(
        <div className="max-w-2xl w-full mx-auto p-6 space-y-6">
            <h1 className="text-2xl font-semibold">Post</h1>

            <input 
                type="text" 
                value={search}
                onChange={ (e) => {
                    setSerach(e.target.value) 
                    setPage(1)   
                } }
                className="w-full border rounded-lg px-3 py-2"
                placeholder="Search post.."
            />

            { loading && (<p>Loading..</p> ) }

            <div className="space-y-4">
                { posts.map((post) => (
                    <div key={post.id} className="border rounded-lg p-4 shadow-sm">
                        <h2 className="font-semibold text-lg">{post.title}</h2>
                        <p className="text-sm">{post.body}</p>
                    </div>
                ))
                }
            </div>

            <div className="flex justify-between pt-4 items-center">
                <button onClick={ () => setPage( page - 1 ) } className="px-4 py-2 rounded bg-gray-200 disabled:opacity-50 text-gray-900">Previous</button>
                <span className="font-medium">Page {page}</span>
                <button onClick={ () => setPage( page + 1 ) } className="px-4 py-2 rounded bg-gray-800 text-gray-100">Next</button>
            </div>

        </div>
    )
}