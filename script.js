const billingToggle =
    document.getElementById("billingToggle");

const prices =
    document.querySelectorAll(".amount");

const periods =
    document.querySelectorAll(".period");

const message =
    document.getElementById("message");


/* Monthly / Yearly Toggle */

billingToggle.addEventListener(
    "change",
    function () {

        const yearly = this.checked;


        prices.forEach(price => {

            if (yearly) {

                price.textContent =
                    price.dataset.yearly;

            } else {

                price.textContent =
                    price.dataset.monthly;

            }

        });


        periods.forEach(period => {

            if (yearly) {

                period.textContent =
                    "/month";

            } else {

                period.textContent =
                    "/month";

            }

        });

    }
);


/* Plan Selection */

function selectPlan(plan) {

    message.textContent =
        `You selected the ${plan} plan!`;

    message.classList.add("show");


    setTimeout(() => {

        message.classList.remove("show");

    }, 3000);

}