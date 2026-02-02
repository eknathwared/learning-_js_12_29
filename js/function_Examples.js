  // Global variables
    var a, b, result;

    // ADD
    function add() {
        a = Number(document.myform.n1.value);   // 1
        b = Number(document.myform.n2.value);   // 2
        result = a + b;
        document.myform.res.value = result.toFixed(2); // 3
    }

    // SUB
    function sub() {
        a = Number(document.myform.n1.value);
        b = Number(document.myform.n2.value);
        result = a - b;
        document.myform.res.value = result.toFixed(2);
    }

    // MUL
    function mul() {
        a = Number(document.myform.n1.value);
        b = Number(document.myform.n2.value);
        result = a * b;
        document.myform.res.value = result.toFixed(2);
    }

    // DIV
    function div() {
        a = Number(document.myform.n1.value);
        b = Number(document.myform.n2.value);

        if (b == 0) {
            alert("Cannot divide by zero");
            return;
        }

        result = a / b;
        document.myform.res.value = result.toFixed(2);
    }