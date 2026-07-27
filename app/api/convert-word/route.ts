import { NextRequest, NextResponse } from "next/server";
import { exec } from "child_process";
import { promisify } from "util";
import fs from "fs/promises";
import path from "path";
import { v4 as uuid } from "uuid";


const execAsync = promisify(exec);



export async function POST(req: NextRequest) {


  try {


    const formData = await req.formData();


    const file = formData.get("file") as File;



    if (!file) {

      return NextResponse.json(
        {
          error: "No file uploaded"
        },
        {
          status:400
        }
      );

    }



    const buffer = Buffer.from(
      await file.arrayBuffer()
    );



    const id = uuid();



    const uploadDir = path.join(
      process.cwd(),
      "uploads"
    );



    await fs.mkdir(
      uploadDir,
      {
        recursive:true
      }
    );



    const docxPath = path.join(
      uploadDir,
      `${id}.docx`
    );



    await fs.writeFile(
      docxPath,
      buffer
    );



    // LibreOffice conversion

    await execAsync(

      `libreoffice --headless --convert-to pdf --outdir "${uploadDir}" "${docxPath}"`

    );




    const pdfPath = path.join(
      uploadDir,
      `${id}.pdf`
    );



    const pdfBuffer = await fs.readFile(
      pdfPath
    );



    // cleanup

    await fs.unlink(docxPath);

    await fs.unlink(pdfPath);




    return new NextResponse(

      pdfBuffer,

      {

        headers:{

          "Content-Type":
          "application/pdf",


          "Content-Disposition":
          `attachment; filename="ToolNexa-Word-To-PDF.pdf"`

        }

      }

    );



  }

  catch(error){


    console.log(error);



    return NextResponse.json(

      {
        error:"Conversion failed"
      },

      {
        status:500
      }

    );


  }


}