"use client";

import { useState } from "react";


export default function AIGrammarChecker() {


  const [text,setText] = useState("");
  const [result,setResult] = useState("");
  const [loading,setLoading] = useState(false);



  const checkGrammar = () => {


    if(!text.trim()){

      alert("Please enter text");

      return;

    }



    setLoading(true);



    setTimeout(()=>{


      let corrected = text;



      // Demo grammar corrections

      corrected = corrected
      .replace(
        /\bi\b/g,
        "I"
      )
      .replace(
        /\s+/g,
        " "
      )
      .trim();



      setResult(

`Original Text:

${text}


Improved Version:

${corrected}


Grammar Check Complete ✅`

      );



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
{" "}Grammar Checker
</span>

</h1>



<p className="text-gray-400 mt-3">

Fix grammar mistakes and improve your writing

</p>





<div className="mt-10 grid md:grid-cols-2 gap-6">



<div className="bg-white/10 border border-cyan-400 rounded-3xl p-8">



<h2 className="text-xl font-bold mb-4">

Enter Text

</h2>



<textarea

value={text}

onChange={(e)=>setText(e.target.value)}

placeholder="Write your sentence here..."

className="w-full h-64 bg-black/40 rounded-xl p-4 outline-none"

/>




<button

onClick={checkGrammar}

disabled={loading}

className="mt-6 bg-cyan-400 text-black px-8 py-3 rounded-xl font-bold"

>


{

loading

?

"Checking..."

:

"Check Grammar"

}


</button>



</div>







<div className="bg-white/10 border border-green-400 rounded-3xl p-8">


<h2 className="text-xl font-bold">

Result

</h2>



<textarea

value={result}

readOnly

className="mt-4 w-full h-64 bg-black/40 rounded-xl p-4"

/>




{

result &&

<button

onClick={copyText}

className="mt-5 bg-green-400 text-black px-8 py-3 rounded-xl font-bold"

>

Copy Result

</button>

}



</div>




</div>



</div>


</main>

);


}