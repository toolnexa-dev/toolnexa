"use client";

import { useState } from "react";


export default function AIEmailWriter() {


  const [type, setType] = useState("Business");
  const [topic, setTopic] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);



  const generateEmail = () => {


    if (!topic.trim()) {

      alert("Please enter email topic");

      return;

    }


    setLoading(true);



    setTimeout(()=>{


      let result = "";



      if(type === "Job"){


        result = `Subject: Job Application

Dear Hiring Manager,

I hope you are doing well.

I am writing to express my interest regarding ${topic}. I believe my skills and experience make me a suitable candidate for this opportunity.

I would appreciate the chance to discuss this further.

Thank you for your time and consideration.

Best regards`;


      }



      else if(type === "Complaint"){


        result = `Subject: Complaint Regarding ${topic}

Dear Support Team,

I am writing to bring your attention to an issue regarding ${topic}. I kindly request you to look into this matter and provide a suitable solution.

Thank you for your support.

Regards`;


      }



      else{


        result = `Subject: Regarding ${topic}

Dear Sir/Madam,

I hope this message finds you well.

I am contacting you regarding ${topic}. I would like to discuss this matter and find a suitable solution.

Thank you for your time.

Best regards`;


      }




      setEmail(result);

      setLoading(false);



    },1000);


  };





  const copyEmail = ()=>{


    navigator.clipboard.writeText(email);

    alert("Copied ✅");


  };





  return (

    <main className="min-h-screen bg-gray-950 text-white p-8">


      <div className="max-w-5xl mx-auto">


        <h1 className="text-5xl font-bold">

          AI

          <span className="text-cyan-400">
            {" "}Email Writer
          </span>

        </h1>



        <p className="text-gray-400 mt-3">

          Generate professional emails instantly

        </p>





        <div className="mt-10 bg-white/10 border border-cyan-400 rounded-3xl p-8">



          <label className="font-bold">

            Email Type

          </label>



          <select

            value={type}

            onChange={(e)=>setType(e.target.value)}

            className="block mt-3 bg-black p-3 rounded-xl w-full"

          >

            <option>Business</option>

            <option>Job</option>

            <option>Complaint</option>

            <option>Reply</option>

          </select>





          <label className="font-bold mt-6 block">

            Email Topic

          </label>



          <input

            value={topic}

            onChange={(e)=>setTopic(e.target.value)}

            placeholder="Example: Leave request, job application..."

            className="mt-3 w-full bg-black p-4 rounded-xl"

          />





          <button

            onClick={generateEmail}

            disabled={loading}

            className="mt-6 bg-cyan-400 text-black px-10 py-3 rounded-xl font-bold"

          >

            {

            loading

            ?

            "Generating..."

            :

            "Generate Email"

            }


          </button>





          {

          email &&


          <div className="mt-8">


            <h2 className="text-xl font-bold">

              Generated Email

            </h2>



            <textarea

              value={email}

              readOnly

              className="mt-4 w-full h-72 bg-black/50 rounded-xl p-5"

            />



            <button

              onClick={copyEmail}

              className="mt-4 bg-green-400 text-black px-8 py-3 rounded-xl font-bold"

            >

              Copy Email

            </button>


          </div>


          }



        </div>


      </div>


    </main>

  );

}