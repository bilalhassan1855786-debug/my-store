"use client";

import { useState } from "react";

export default function ContactPage(){

const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [message,setMessage] = useState("");

const sendMessage = async () => {

const res = await fetch("/api/contact",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
name,
email,
message
})
});

if(res.ok){
alert("Message sent successfully");
setName("");
setEmail("");
setMessage("");
}else{
alert("Failed to send message");
}

};

return(

<div className="max-w-3xl mx-auto mt-16">

<h1 className="text-3xl font-bold mb-6">Contact Us</h1>

<div className="bg-white p-6 shadow rounded">

<input
className="border p-2 w-full mb-4"
placeholder="Your Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
className="border p-2 w-full mb-4"
placeholder="Your Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<textarea
className="border p-2 w-full mb-4"
rows={5}
placeholder="Your Message"
value={message}
onChange={(e)=>setMessage(e.target.value)}
/>

<button
onClick={sendMessage}
className="bg-black text-white px-6 py-2 rounded"
>
Send Message
</button>

</div>

</div>

);

}