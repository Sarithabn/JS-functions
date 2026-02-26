"use strict";

/**
 * Utility Module
 * Handles DOM operations
 */
const DOMUtils = (() => {
    const outputElement = document.getElementById("output");

    const print = (message) => {
        outputElement.textContent += message + "\n";
    };

    const clear = () => {
        outputElement.textContent = "";
    };

    return {
        print,
        clear
    };
})();


/**
 * Functions Module
 * Demonstrates various JavaScript function types
 */
const FunctionDemo = (() => {

    const declarationDemo = () => {
        function greet() {
            return "Hello from Function Declaration";
        }
        return greet();
    };

    const expressionDemo = () => {
        const greet = function () {
            return "Hello from Function Expression";
        };
        return greet();
    };

    const arrowDemo = () => {
        const greet = () => "Hello from Arrow Function";
        return greet();
    };

    const parameterDemo = () => {
        const add = (a, b) => a + b;
        return `5 + 10 = ${add(5, 10)}`;
    };

    const callbackDemo = () => {
        const process = (callback) => {
            callback();
        };

        let message = "";
        process(() => {
            message = "Callback Executed Successfully!";
        });

        return message;
    };

    return {
        declarationDemo,
        expressionDemo,
        arrowDemo,
        parameterDemo,
        callbackDemo
    };

})();


/**
 * Event Binding (No Inline JS)
 */
document.addEventListener("DOMContentLoaded", () => {

    const buttons = document.querySelectorAll("button");

    buttons.forEach(button => {
        button.addEventListener("click", () => {

            const action = button.dataset.action;
            DOMUtils.clear();

            if (FunctionDemo[action + "Demo"]) {
                const result = FunctionDemo[action + "Demo"]();
                DOMUtils.print(result);
            }

        });
    });

});