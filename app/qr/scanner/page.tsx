"use client";

import { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";

export default function QRScannerPage() {
  const scannerRef = useRef<Html5Qrcode | null>(null);

  const [result, setResult] = useState("");
  const [scanning, setScanning] = useState(false);


  const startScanner = async () => {

    if (scanning) return;


    try {

      if (scannerRef.current) {

        try {
          await scannerRef.current.clear();
        } catch {}

        scannerRef.current = null;

      }


      const scanner = new Html5Qrcode("reader");

      scannerRef.current = scanner;


      setScanning(true);



      await scanner.start(

        { facingMode: "environment" },

        {
          fps: 10,
          qrbox: {
            width: 250,
            height: 250,
          },
        },


        async (decodedText) => {

          setResult(decodedText);


          try {

            await scanner.stop();

            scanner.clear();

          } catch (e) {

            console.error(e);

          }


          scannerRef.current = null;

          setScanning(false);

        },


        () => {}

      );


    } catch (err) {

      console.error(err);

      alert("Unable to access camera.");

      setScanning(false);

    }

  };





  const stopScanner = async () => {

    if (!scannerRef.current) return;


    try {

      await scannerRef.current.stop();

      scannerRef.current.clear();


    } catch (e) {

      console.error(e);

    }


    scannerRef.current = null;

    setScanning(false);

  };






  useEffect(() => {

    return () => {

      if (scannerRef.current) {


        scannerRef.current
          .stop()
          .catch(() => {});


        scannerRef.current.clear();


      }

    };

  }, []);






  return (

    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">

      <div className="mx-auto max-w-4xl">


        <h1 className="text-5xl font-bold">

          QR{" "}

          <span className="text-cyan-400">
            Scanner
          </span>

        </h1>



        <p className="mt-4 text-gray-400">

          Scan QR codes using your device camera.

        </p>





        <div className="mt-10 rounded-2xl border-2 border-dashed border-cyan-500 p-10">


          <div
            id="reader"
            className="mx-auto w-full max-w-md overflow-hidden rounded-xl"
          />



          <div className="mt-8 flex gap-4">


            <button

              onClick={startScanner}

              disabled={scanning}

              className="flex-1 rounded-xl bg-cyan-500 py-3 font-bold text-black disabled:opacity-50"

            >

              {scanning
                ? "Scanner Running..."
                : "Start Scanner"}

            </button>




            <button

              onClick={stopScanner}

              disabled={!scanning}

              className="flex-1 rounded-xl bg-red-500 py-3 font-bold disabled:opacity-50"

            >

              Stop

            </button>


          </div>






          {result && (

            <div className="mt-10 rounded-xl bg-slate-800 p-6">


              <h2 className="mb-3 text-xl font-bold">

                Scan Result

              </h2>



              <p className="break-all text-cyan-400">

                {result}

              </p>





              {result.startsWith("http") && (

                <a

                  href={result}

                  target="_blank"

                  rel="noopener noreferrer"

                  className="mt-4 inline-block rounded-lg bg-cyan-500 px-5 py-2 font-bold text-black"

                >

                  Open Link

                </a>

              )}


            </div>

          )}


        </div>


      </div>


    </main>

  );

}