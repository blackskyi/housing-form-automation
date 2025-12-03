function onFormSubmit(e) {
  try {
    const response = e.response;
    const itemResponses = response.getItemResponses();
    const email = "gprasann@usc.edu, rh86050@usc.edu, mailhsm@usc.edu ";
    const formName = "USC Housing Equipment / Asset Form";

    // Create JSON object for form data
    const jsonData = {
      formName: formName,
      timestamp: new Date().toISOString(),
      submissionId: response.getId(),
      responses: []
    };

    let htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; color: #333; }
          h1 { color: #1f73b7; border-bottom: 3px solid #1f73b7; padding-bottom: 10px; }
          table { border-collapse: collapse; width: 100%; margin-top: 20px; }
          td { padding: 12px; border: 1px solid #ddd; }
          .label { background-color: #e8f0f7; font-weight: bold; width: 35%; }
          .timestamp { color: #999; font-size: 12px; margin-top: 20px; text-align: center; }
          a { color: #1f73b7; text-decoration: none; }
          a:hover { text-decoration: underline; }
        </style>
      </head>
      <body>
        <h1>${formName}</h1>
        <table>
    `;

    for (let i = 0; i < itemResponses.length; i++) {
      const itemResponse = itemResponses[i];
      const question = itemResponse.getItem().getTitle();
      const itemType = itemResponse.getItem().getType();
      const answer = itemResponse.getResponse();

      if (itemType === FormApp.ItemType.FILE_UPLOAD) {
        const fileIds = answer;
        const fileIdArray = Array.isArray(fileIds) ? fileIds : [fileIds];

        let links = '';
        const fileData = [];

        for (let j = 0; j < fileIdArray.length; j++) {
          try {
            const fileId = fileIdArray[j];
            const file = DriveApp.getFileById(fileId);

            // Make file accessible to anyone with link
            file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

            const fileUrl = file.getUrl();
            const fileName = file.getName();

            links += `<a href="${fileUrl}" target="_blank">${fileName}</a><br>`;

            // Add file info to JSON
            fileData.push({
              fileName: fileName,
              fileId: fileId,
              fileUrl: fileUrl
            });
          } catch (fileError) {
            Logger.log("ERROR: " + fileError.toString());
          }
        }

        htmlContent += `
          <tr>
            <td class="label">${question}</td>
            <td>${links}</td>
          </tr>
        `;

        // Add to JSON data
        jsonData.responses.push({
          question: question,
          type: "FILE_UPLOAD",
          files: fileData
        });

      } else {
        htmlContent += `
          <tr>
            <td class="label">${question}</td>
            <td>${answer || '<i>No answer</i>'}</td>
          </tr>
        `;

        // Add to JSON data
        jsonData.responses.push({
          question: question,
          type: itemType.toString(),
          answer: answer || null
        });
      }
    }

    htmlContent += `
        </table>
        <p class="timestamp">Generated: ${new Date().toLocaleString()}</p>
      </body>
      </html>
    `;

    // Create PDF blob
    const htmlBlob = Utilities.newBlob(htmlContent, MimeType.HTML);
    const pdfBlob = htmlBlob.getAs(MimeType.PDF).setName("Form_Submission_" + new Date().getTime() + ".pdf");

    // Create JSON blob
    const jsonString = JSON.stringify(jsonData, null, 2);
    const jsonBlob = Utilities.newBlob(jsonString, MimeType.PLAIN_TEXT)
      .setName("Form_Submission_" + new Date().getTime() + ".json");

    // Send email with both attachments
    MailApp.sendEmail(
      email,
      "New Form Submission: " + formName,
      "A new form submission has been received. Images are linked in the PDF (click to view).",
      {
        attachments: [pdfBlob, jsonBlob],
        htmlBody: htmlContent
      }
    );

    Logger.log("✓ Email sent successfully with PDF and JSON attachments");

  } catch (error) {
    Logger.log("ERROR: " + error.toString());
  }
}
