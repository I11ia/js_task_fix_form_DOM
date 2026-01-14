"use strict";var inputs=document.querySelectorAll("form input");inputs.forEach(function(e){var t=document.createElement("label");t.classList.add("field-label"),t.htmlFor=e.id,t.textContent=e.name;var a=e.name;e.placeholder=a[0].toUpperCase()+a.slice(1),e.parentElement.append(t)});
//# sourceMappingURL=js_task_fix_form_DOM.6e05ad2a.js.map
