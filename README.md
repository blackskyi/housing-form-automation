# USC Housing Form Automation

Google Apps Script automation for USC Housing Equipment/Asset Form submissions. This script automatically processes form submissions and sends formatted email notifications with PDF and JSON attachments.

## Features

- **Automated Email Notifications**: Sends emails to specified recipients when forms are submitted
- **PDF Generation**: Creates a professionally formatted PDF with form responses
- **JSON Export**: Generates structured JSON data for each submission
- **File Upload Handling**: Processes file uploads and makes them accessible via shareable links
- **HTML Email**: Sends beautifully formatted HTML emails with submission details

## Setup Instructions

### Prerequisites
- Google Account with access to Google Forms
- Google Apps Script access
- USC email account

### Installation

1. **Create or Open Your Google Form**
   - Go to [Google Forms](https://forms.google.com)
   - Create a new form or open your existing USC Housing Equipment/Asset Form

2. **Open Script Editor**
   - In your form, click the three dots menu (⋮) in the top right
   - Select "Script editor"
   - This opens the Google Apps Script editor

3. **Add the Script**
   - Delete any existing code in the editor
   - Copy the contents of `FormSubmissionHandler.gs`
   - Paste it into the script editor

4. **Configure Email Recipients**
   - In the script, locate this line:
     ```javascript
     const email = "gprasann@usc.edu, rh86050@usc.edu, mailhsm@usc.edu ";
     ```
   - Update with your desired email addresses (comma-separated)

5. **Set Up Trigger**
   - In the Apps Script editor, click the clock icon (Triggers) in the left sidebar
   - Click "+ Add Trigger"
   - Configure the trigger:
     - Function: `onFormSubmit`
     - Event source: "From form"
     - Event type: "On form submit"
   - Click "Save"

6. **Authorize the Script**
   - The first time the trigger runs, you'll need to authorize the script
   - Follow the prompts to grant necessary permissions

## How It Works

1. **Form Submission**: When someone submits the Google Form
2. **Script Execution**: The `onFormSubmit` trigger automatically runs
3. **Data Processing**: The script collects all form responses
4. **File Handling**: For file uploads, the script:
   - Sets sharing permissions to "Anyone with link"
   - Generates accessible URLs
5. **Document Generation**: Creates both PDF and JSON versions of the submission
6. **Email Delivery**: Sends formatted email with:
   - HTML body showing all responses
   - PDF attachment
   - JSON attachment
   - Clickable links to uploaded files

## Email Output

The generated email includes:
- **Subject**: "New Form Submission: USC Housing Equipment / Asset Form"
- **Body**: HTML-formatted table with all questions and answers
- **Attachments**:
  - PDF document with formatted responses
  - JSON file with structured data

## JSON Output Structure

```json
{
  "formName": "USC Housing Equipment / Asset Form",
  "timestamp": "2025-12-03T12:34:56.789Z",
  "submissionId": "form_submission_id",
  "responses": [
    {
      "question": "Question text",
      "type": "TEXT",
      "answer": "Response text"
    },
    {
      "question": "File upload question",
      "type": "FILE_UPLOAD",
      "files": [
        {
          "fileName": "image.jpg",
          "fileId": "google_drive_file_id",
          "fileUrl": "https://drive.google.com/..."
        }
      ]
    }
  ]
}
```

## Troubleshooting

### Script Not Running
- Check that the trigger is properly configured
- Verify you've authorized the script
- Check the execution log: View > Executions

### Emails Not Received
- Verify email addresses are correct
- Check spam/junk folders
- Ensure the script has email sending permissions

### File Upload Issues
- Confirm the form has file upload questions enabled
- Verify Drive API permissions are granted
- Check that uploaded files are in the form's Google Drive folder

## Development

### Testing
To test the script without submitting the form:
1. Create a test form submission
2. View logs in Apps Script editor: View > Logs
3. Check execution history: View > Executions

### Customization

#### Change Form Name
```javascript
const formName = "Your Custom Form Name";
```

#### Modify Email Styling
Edit the CSS in the `htmlContent` variable (lines 14-25)

#### Add Additional Processing
Extend the script in the `onFormSubmit` function to add custom logic

## Security Notes

- File uploads are set to "Anyone with link" visibility
- Email addresses are hardcoded in the script
- Consider using Google Apps Script properties for sensitive configuration
- Review Google's Apps Script [security best practices](https://developers.google.com/apps-script/guides/security)

## License

This project is created for USC Housing internal use.

## Support

For issues or questions, contact:
- gprasann@usc.edu
- rh86050@usc.edu
- mailhsm@usc.edu

## Version History

- **v1.0.0** - Initial release with PDF/JSON generation and email notifications
