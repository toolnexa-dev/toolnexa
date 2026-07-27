"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";

export default function PDFSignPage() {

  const [pdf, setPdf] = useState<File | null>(null);
  const [signature, setSignature] = useState<File | null>(null);

  const [preview, setPreview] = useState<string | null>(null);

  const [xPosition, setXPosition] = useState(50);
  const [yPosition, setYPosition] = useState(50);

  const [size, setSize] = useState(150);

  const [allPages, setAllPages] = useState(true);

  const [loading, setLoading] = useState(false);


  const uploadSignature = (file: File) => {

    setSignature(file);

    const url = URL.createObjectURL(file);

    setPreview(url);

  };


  const signPDF = async () => {

    if (!pdf) {
      alert("Please upload PDF");
      return;
    }

    if (!signature) {
      alert("Please upload signature");
      return;
    }


    try {

      setLoading(true);


      const pdfData = await pdf.arrayBuffer();

      const signData = await signature.arrayBuffer();


      const pdfDoc = await PDFDocument.load(pdfData);


      let img;


      if (signature.type === "image/png") {

        img = await pdfDoc.embedPng(signData);

      } else {

        img = await pdfDoc.embedJpg(signData);

      }



      const pages = pdfDoc.getPages();



      if (allPages) {

        pages.forEach((page) => {

          page.drawImage(img, {

            x: xPosition,

            y: yPosition,

            width: size,

            height: size / 2,

          });

        });


      } else {


        pages[0].drawImage(img, {

          x: xPosition,

          y: yPosition,

          width: size,

          height: size / 2,

        });


      }



      const output = await pdfDoc.save();


      const blob = new Blob(

        [new Uint8Array(output)],

        {
          type: "application/pdf",
        }

      );


      const downloadURL = URL.createObjectURL(blob);


      const a = document.createElement("a");

      a.href = downloadURL;

      a.download = "ToolNexa-Signed.pdf";

      document.body.appendChild(a);

      a.click();

      document.body.removeChild(a);


      URL.revokeObjectURL(downloadURL);


      alert("PDF Signed Successfully ✅");


    } catch (err) {

      console.log(err);

      alert("Something went wrong");


    } finally {

      setLoading(false);

    }

  };



  return (

    <main className="min-h-screen bg-gray-950 text-white p-8">


      <div className="max-w-5xl mx-auto">


        <h1 className="text-5xl font-bold">

          PDF
          <span className="text-cyan-400">
            {" "}Sign Pro
          </span>

        </h1>


        <p className="text-gray-400 mt-3">
          Professional PDF signature tool
        </p>



        <div className="mt-10 bg-white/10 rounded-3xl p-8 border border-cyan-500">


          <label className="font-bold">
            Upload PDF
          </label>


          <input
            type="file"
            accept="application/pdf"
            className="block mt-3 mb-8"
            onChange={(e) => {

              if (e.target.files) {

                setPdf(e.target.files[0]);

              }

            }}
          />



          <label className="font-bold">
            Upload Signature
          </label>


          <input
            type="file"
            accept="image/png,image/jpeg"
            className="block mt-3"
            onChange={(e) => {

              if (e.target.files) {

                uploadSignature(e.target.files[0]);

              }

            }}
          />



          {preview && (

            <div className="mt-6">

              <h3>
                Signature Preview
              </h3>


              <img
                src={preview}
                className="w-44 mt-3 bg-white p-3 rounded"
              />

            </div>

          )}




          <div className="mt-8 space-y-5">


            <div>

              <label>
                X Position : {xPosition}
              </label>


              <input
                type="range"
                min="0"
                max="500"
                value={xPosition}
                onChange={(e) =>
                  setXPosition(+e.target.value)
                }
                className="w-full"
              />

            </div>



            <div>

              <label>
                Y Position : {yPosition}
              </label>


              <input
                type="range"
                min="0"
                max="700"
                value={yPosition}
                onChange={(e) =>
                  setYPosition(+e.target.value)
                }
                className="w-full"
              />

            </div>



            <div>

              <label>
                Signature Size : {size}
              </label>


              <input
                type="range"
                min="50"
                max="300"
                value={size}
                onChange={(e) =>
                  setSize(+e.target.value)
                }
                className="w-full"
              />

            </div>


          </div>




          <div className="mt-8 flex items-center gap-3">


            <input
              type="checkbox"
              checked={allPages}
              onChange={(e) =>
                setAllPages(e.target.checked)
              }
            />


            <label>
              Sign All Pages
            </label>


          </div>




          <button

            onClick={signPDF}

            disabled={loading}

            className="mt-8 bg-cyan-400 text-black px-10 py-3 rounded-xl font-bold"

          >

            {loading
              ? "Processing..."
              : "Create Signed PDF"}

          </button>




          <button

            onClick={() => {

              setPdf(null);

              setSignature(null);

              setPreview(null);

            }}

            className="ml-5 mt-8 bg-red-500 px-8 py-3 rounded-xl font-bold"

          >

            Reset

          </button>



        </div>


      </div>


    </main>

  );

}