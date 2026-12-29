// Builds an email from the form. Nothing is sent from this page.
(function () {
  var form = document.getElementById('enquiry'), said = document.getElementById('said'), to = 'shyam@fluxproducts.in';
  var asked = new URLSearchParams(location.search).get('product');
  if (asked && [].some.call(form.product.options, function (o) { return o.value === asked; })) form.product.value = asked;
  function build() {
    var name = form.product.options[form.product.selectedIndex].text;
    var lines = [['Needed', name], ['Input', form.input.value], ['Output', form.output.value], ['Quantity', form.quantity.value], ['Equipment', form.equipment.value], ['Anything else', form.notes.value]];
    return { subject: 'Enquiry: ' + (form.product.value ? name : 'power supply'), body: lines.map(function (l) { return l[0] + ': ' + l[1].trim(); }).join('\r\n') };
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var m = build();
    location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(m.subject) + '&body=' + encodeURIComponent(m.body);
    said.textContent = 'If no email opened, copy the text and send it to ' + to + '.';
  });
  document.getElementById('copy').addEventListener('click', function () {
    var m = build();
    navigator.clipboard.writeText(m.subject + '\n\n' + m.body.replace(/\r/g, '')).then(function () {
      said.textContent = 'Copied. Paste it into an email to ' + to + '.';
    }, function () { said.textContent = 'Your browser didn\u2019t allow the copy. Please email ' + to + '.'; });
  });
})();
