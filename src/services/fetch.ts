export function fetchPage(): string {
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
</head>
<body>
<input id="inp">
<button id="bt" type="button">Go</button>
<script>
document.getElementById('bt').addEventListener('click', function () {
  var inp = document.getElementById('inp');
  fetch(inp.value).then(function (response) {
    return response.text();
  }).then(function (text) {
    inp.value = text;
  });
});
</script>
</body>
</html>`;
}
