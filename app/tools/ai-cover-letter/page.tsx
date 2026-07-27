"use client";

import { useState } from "react";


export default function AICoverLetter() {


  const [name,setName] = useState("");
  const [role,setRole] = useState("");
  const [company,setCompany] = useState("");
  const [skills,setSkills] = useState("");

  const [letter,setLetter] = useState("");
  const [loading,setLoading] = useState(false);



  const generateLetter = () => {


    if(!name || !role || !company){

      alert("Please fill required details");

      return;

    }



    setLoading(true);



    setTimeout(()=>{


      const result = `

Dear Hiring Manager,


I am writing to express my interest in the ${role} position at ${company}.


My name is ${name}. I have skills and knowledge in ${skills || "relevant technologies and professional skills"}.


I am a motivated and hardworking individual who is eager to contribute to your organization. I believe my dedication, learning ability, and skills make me a suitable candidate for this opportunity.


I would appreciate the opportunity to discuss how my skills can benefit your team.


Thank you for considering my application.


Sincerely,

${name}

`;



      setLetter(result);


      setLoading(false);



    },1000);



  };





  const copyLetter = ()=>{


    navigator.clipboard.writeText(letter);

    alert("Copied ✅");


  };





return (

<main className="min-h-screen bg-gray-950 text-white p-8">


<div className="max-w-5xl mx-auto">



<h1 className="text-5xl font-bold">

AI

<span className="text-cyan-400">
{" "}Cover Letter
</span>

</h1>



<p className="text-gray-400 mt-3">

Create professional job cover letters instantly

</p>





<div className="mt-10 grid md:grid-cols-2 gap-6">



<div className="bg-white/10 border border-cyan-400 rounded-3xl p-8">


<input

placeholder="Your Name"

value={name}

onChange={(e)=>setName(e.target.value)}

className="w-full bg-black p-3 rounded-xl mb-4"

/>



<input

placeholder="Job Role"

value={role}

onChange={(e)=>setRole(e.target.value)}

className="w-full bg-black p-3 rounded-xl mb-4"

/>



<input

placeholder="Company Name"

value={company}

onChange={(e)=>setCompany(e.target.value)}

className="w-full bg-black p-3 rounded-xl mb-4"

/>




<textarea

placeholder="Your Skills"

value={skills}

onChange={(e)=>setSkills(e.target.value)}

className="w-full bg-black p-3 rounded-xl"

/>





<button

onClick={generateLetter}

disabled={loading}

className="mt-6 bg-cyan-400 text-black px-8 py-3 rounded-xl font-bold"

>

{

loading

?

"Generating..."

:

"Generate Cover Letter"

}

</button>



</div>







<div className="bg-white/10 border border-green-400 rounded-3xl p-8">


<h2 className="text-xl font-bold">

Cover Letter Preview

</h2>



<textarea

value={letter}

readOnly

className="mt-5 w-full h-96 bg-black/40 rounded-xl p-4"

/>




{

letter &&

<button

onClick={copyLetter}

className="mt-5 bg-green-400 text-black px-8 py-3 rounded-xl font-bold"

>

Copy Letter

</button>

}



</div>




</div>


</div>


</main>

);


}