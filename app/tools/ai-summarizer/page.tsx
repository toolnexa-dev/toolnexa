"use client";

import { useState } from "react";


export default function AISummarizer() {


  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);



  const summarizeText = async () => {


    if (!text.trim()) {

      alert("Please enter text");

      return;

    }



    setLoading(true);



    // Demo summary logic
    setTimeout(() => {


      const words = text.split(" ");


      const shortText = words
        .slice(0, Math.min(50, words.length))
        .join(" ");



      setSummary(
        shortText + "..."
      );



      setLoading(false);



    }, 1000);



  };





  return (

    <main className="min-h-screen bg-gray-950 text-white p-8">


      <div className="max-w-5xl mx-auto">



        <h1 className="text-5xl font-bold">

          AI

          <span className="text-cyan-400">
            {" "}Summarizer
          </span>

        </h1>



        <p className="text-gray-400 mt-3">

          Summarize long text instantly with AI

        </p>





        <div className="mt-10 grid md:grid-cols-2 gap-6">



          {/* Input */}


          <div className="bg-white/10 border border-cyan-400 rounded-3xl p-6">


            <h2 className="text-xl font-bold mb-4">

              Enter Text

            </h2>



            <textarea

              value={text}

              onChange={(e)=>setText(e.target.value)}

              placeholder="Paste your long text here..."

              className="w-full h-72 bg-black/30 rounded-xl p-4 outline-none"

            />




            <button

              onClick={summarizeText}

              disabled={loading}

              className="mt-5 bg-cyan-400 text-black px-8 py-3 rounded-xl font-bold"

            >

              {

                loading

                ?

                "Summarizing..."

                :

                "Generate Summary"

              }


            </button>



          </div>





          {/* Output */}



          <div className="bg-white/10 border border-green-400 rounded-3xl p-6">


            <h2 className="text-xl font-bold mb-4">

              Summary Result

            </h2>



            <div className="bg-black/30 rounded-xl p-4 min-h-72">


              {

                summary

                ?

                summary

                :

                <span className="text-gray-500">

                  Your summary will appear here...

                </span>


              }


            </div>



          </div>



        </div>




      </div>


    </main>

  );


}