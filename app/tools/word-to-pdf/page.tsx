"use client";

import { useState } from "react";


export default function WordToPDF() {


  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);



  const convertPDF = async () => {


    if (!file) {

      alert("Please select a Word file");

      return;

    }



    try {


      setLoading(true);



      const formData = new FormData();


      formData.append(
        "file",
        file
      );



      const response = await fetch(
        "/api/convert-word",
        {
          method: "POST",
          body: formData
        }
      );



      if (!response.ok) {


        const errorText = await response.text();


        throw new Error(errorText || "Conversion failed");


      }





      const blob = await response.blob();



      const downloadUrl = URL.createObjectURL(
        blob
      );



      const link = document.createElement("a");


      link.href = downloadUrl;


      link.download =
        "ToolNexa-Word-To-PDF.pdf";



      document.body.appendChild(link);


      link.click();


      link.remove();



      URL.revokeObjectURL(downloadUrl);



      alert(
        "PDF Created Successfully ✅"
      );


    }



    catch(error) {


      console.log(error);


      alert(
        "Error: " + String(error)
      );


    }



    finally {


      setLoading(false);


    }


  };





  return (

    <main className="min-h-screen bg-gray-950 text-white p-8">


      <div className="max-w-4xl mx-auto">



        <h1 className="text-5xl font-bold">

          Word

          <span className="text-cyan-400">
            {" "}To PDF
          </span>

        </h1>



        <p className="text-gray-400 mt-3">

          Convert Word documents into PDF

        </p>




        <div className="mt-10 bg-white/10 border border-cyan-400 rounded-3xl p-8">



          <input

            type="file"

            accept=".doc,.docx"

            className="block"

            onChange={(e)=>{


              if(e.target.files){

                setFile(
                  e.target.files[0]
                );

              }


            }}

          />





          {
            file &&

            <div className="mt-5 text-green-400">

              Selected File:

              <br />

              {file.name}

            </div>

          }





          <button

            onClick={convertPDF}

            disabled={loading}

            className="mt-8 bg-cyan-400 text-black px-10 py-3 rounded-xl font-bold disabled:opacity-50"

          >


            {

              loading

              ?

              "Converting..."

              :

              "Convert To PDF"

            }


          </button>




        </div>




      </div>


    </main>

  );


}