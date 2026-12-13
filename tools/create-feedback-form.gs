/**
 * SUES Report Feedback form: one-time setup.
 *
 * Run this ONCE while signed in to Google as sues@sun.ac.ug:
 *   1. Open https://script.google.com and click "New project".
 *   2. Delete what is there, paste this whole file, and click Save.
 *   3. Choose createSuesFeedbackForm in the function menu and click Run.
 *   4. Allow the permissions Google asks for (it is your own script).
 *   5. Open "Execution log" and copy the three links it prints.
 *
 * It creates:
 *   - the feedback form (only the message is required),
 *   - a private Google Sheet that collects every response,
 *   - an email to sues@sun.ac.ug for each new response.
 */

var NOTIFY_EMAIL = 'sues@sun.ac.ug';

function createSuesFeedbackForm() {
  var form = FormApp.create('SUES Report Feedback');
  form.setDescription(
    'Share your feedback on reports of the Soroti University Engineering Society (SUES).\n\n' +
    'Only your message is required. Your email and phone number are seen only by the SUES Cabinet ' +
    'and are used only to reply to you. They are never published.'
  );
  form.setConfirmationMessage('Thank you for your feedback. The SUES Cabinet reads every response. Advancing Innovation!');
  form.setAllowResponseEdits(false);
  form.setLimitOneResponsePerUser(false);
  form.setShowLinkToRespondAgain(true);
  try { form.setRequireLogin(false); } catch (err) { Logger.log('Note: could not open the form to people outside sun.ac.ug: ' + err); }

  form.addListItem()
    .setTitle('Which report is your feedback about?')
    .setChoiceValues(['End-of-Semester Report, Semester One 2026/27', 'General feedback to SUES'])
    .setRequired(false);

  form.addParagraphTextItem()
    .setTitle('Your message')
    .setHelpText('Comments, questions, suggestions or ideas for SUES.')
    .setRequired(true);

  form.addTextItem()
    .setTitle('Email address')
    .setHelpText('Optional. Only if you would like a reply.')
    .setValidation(FormApp.createTextValidation().requireTextIsEmail().build())
    .setRequired(false);

  form.addTextItem()
    .setTitle('Phone number')
    .setHelpText('Optional. For example 07XX XXX XXX.')
    .setRequired(false);

  form.addMultipleChoiceItem()
    .setTitle('Cohort / year of study')
    .setChoiceValues(['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Alumni', 'Staff'])
    .showOtherOption(true)
    .setRequired(false);

  form.addMultipleChoiceItem()
    .setTitle('Course / programme')
    .setChoiceValues([
      'Electronics and Computer Engineering (ECS)',
      'Electrical and Electronics Engineering (EEE)'
    ])
    .showOtherOption(true)
    .setRequired(false);

  var sheet = SpreadsheetApp.create('SUES Report Feedback (Responses)');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());

  ScriptApp.newTrigger('emailNewFeedback').forForm(form).onFormSubmit().create();

  Logger.log('FORM LINK (share this):   ' + form.getPublishedUrl());
  Logger.log('EMBED LINK (for the site): ' + form.getPublishedUrl() + '?embedded=true');
  Logger.log('RESPONSES SHEET (private): ' + sheet.getUrl());
  Logger.log('EDIT THE FORM:             ' + form.getEditUrl());
}

function emailNewFeedback(e) {
  var lines = e.response.getItemResponses().map(function (r) {
    var a = r.getResponse();
    return r.getItem().getTitle() + ':\n' + (Array.isArray(a) ? a.join(', ') : (a || '-')) + '\n';
  });
  var replyTo = '';
  e.response.getItemResponses().forEach(function (r) {
    if (r.getItem().getTitle() === 'Email address' && r.getResponse()) replyTo = r.getResponse();
  });
  var options = {};
  if (replyTo) options.replyTo = replyTo;
  MailApp.sendEmail(
    NOTIFY_EMAIL,
    'New SUES report feedback',
    'New feedback received on ' + e.response.getTimestamp() + '\n\n' + lines.join('\n') +
    '\n---\nAll responses are in the "SUES Report Feedback (Responses)" sheet in the sues@sun.ac.ug Google Drive.',
    options
  );
}
