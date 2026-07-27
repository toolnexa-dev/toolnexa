"use client";

import { useState } from "react";


export default function AIContentGenerator() {


  const [type,setType] = useState("Blog");
  const [topic,setTopic] = useState("");
  const [result,setResult] = useState("");
  const [loading,setLoading] = useState(false);



  const generateContent = () => {


    if(!topic.trim()){

      alert("Please enter topic");

      return;

    }



    setLoading(true);



    setTimeout(()=>{


      let content = "";



      if(type==="Blog"){


        content =
`Title: ${topic}

Introduction:

${topic} is an important topic that helps people understand new ideas and opportunities.

Main Content:

In today's world, learning about ${topic} can improve knowledge and create better results. With the right approach, anyone can achieve success.

Conclusion:

Understanding ${topic} and applying it effectively can make a positive difference.`;



      }


      else if(type==="Social Media"){


        content =
`🚀 ${topic}

Discover new possibilities and learn something amazing today!

✨ Start your journey
🔥 Stay updated
💡 Keep growing

#${topic.replaceAll(" ","")}`;

      }


      else {


        content =
`Product Description:

Introducing ${topic}.

Designed to provide quality, reliability and great user experience.

Perfect choice for people looking for an effective solution.

Order now and experience the difference.`;

      }




      setResult(content);


      setLoading(false);



    },1000);



  };





  const copyText=()=>{


    navigator.clipboard.writeText(result);

    alert("Copied ✅");


  };





return (

<main className="min-h-screen bg-gray-950 text-white p-8">


<div className="max-w-5xl mx-auto">



<h1 className="text-5xl font-bold">

AI

<span className="text-cyan-400">
{" "}Content Generator
</span>

</h1>



<p className="text-gray-400 mt-3">

Generate blogs, captions and marketing content

</p>





<div className="mt-10 grid md:grid-cols-2 gap-6">



<div className="bg-white/10 border border-cyan-400 rounded-3xl p-8">


<select

value={type}

onChange={(e)=>setType(e.target.value)}

className="w-full bg-black p-3 rounded-xl"

>

<option>Blog</option>

<option>Social Media</option>

<option>Product Description</option>

</select>




<input

value={topic}

onChange={(e)=>setTopic(e.target.value)}

placeholder="Enter topic..."

className="mt-5 w-full bg-black p-4 rounded-xl"

/>




<button

onClick={generateContent}

disabled={loading}

className="mt-6 bg-cyan-400 text-black px-8 py-3 rounded-xl font-bold"

>

{

loading

?

"Generating..."

:

"Generate Content"

}

</button>



</div>







<div className="bg-white/10 border border-green-400 rounded-3xl p-8">


<h2 className="font-bold text-xl">

Generated Content

</h2>


<textarea

value={result}

readOnly

className="mt-5 w-full h-80 bg-black/40 rounded-xl p-4"

/>



{

result &&

<button

onClick={copyText}

className="mt-5 bg-green-400 text-black px-8 py-3 rounded-xl font-bold"

>

Copy

</button>

}



</div>



</div>


</div>


</main>

);

}