"use client";

import { useState } from "react";


export default function AITranslator() {


  const [text,setText] = useState("");
  const [language,setLanguage] = useState("Malayalam");
  const [result,setResult] = useState("");
  const [loading,setLoading] = useState(false);



  const translateText = () => {


    if(!text.trim()){

      alert("Please enter text");

      return;

    }



    setLoading(true);



    setTimeout(()=>{


      const output = 
`Translated to ${language}:

${text}

(Demo translation - Connect AI API for real translation)`;


      setResult(output);


      setLoading(false);



    },1000);



  };





  const copyText = ()=>{


    navigator.clipboard.writeText(result);

    alert("Copied ✅");


  };





return (

<main className="min-h-screen bg-gray-950 text-white p-8">


<div className="max-w-5xl mx-auto">



<h1 className="text-5xl font-bold">

AI

<span className="text-cyan-400">
{" "}Translator
</span>

</h1>



<p className="text-gray-400 mt-3">

Translate text into different languages

</p>





<div className="mt-10 grid md:grid-cols-2 gap-6">



<div className="bg-white/10 border border-cyan-400 rounded-3xl p-8">


<h2 className="font-bold text-xl mb-4">

Enter Text

</h2>


<textarea

value={text}

onChange={(e)=>setText(e.target.value)}

placeholder="Type your text here..."

className="w-full h-60 bg-black/40 rounded-xl p-4"

/>




<select

value={language}

onChange={(e)=>setLanguage(e.target.value)}

className="mt-5 w-full bg-black p-3 rounded-xl"

>


<option>Malayalam</option>

<option>English</option>

<option>Hindi</option>

<option>Arabic</option>

<option>Spanish</option>

<option>French</option>


</select>




<button

onClick={translateText}

disabled={loading}

className="mt-6 bg-cyan-400 text-black px-8 py-3 rounded-xl font-bold"

>


{

loading

?

"Translating..."

:

"Translate"

}


</button>


</div>







<div className="bg-white/10 border border-green-400 rounded-3xl p-8">


<h2 className="font-bold text-xl">

Result

</h2>


<textarea

value={result}

readOnly

className="mt-5 w-full h-60 bg-black/40 rounded-xl p-4"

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