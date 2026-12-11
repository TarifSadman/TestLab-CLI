if (localStorage.getItem("exit_popin_checkout_seen") !== "true") {
    var style = document.createElement("style");
    style.textContent = `
      #dy-popin-desktop-overlay {
        display: none;
        position: fixed;
        z-index: 200;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        overflow: auto;
        font-family: "Lato" !important;
        background-color: rgba(0,0,0,0.4);
      }
      
      #dy-popin-desktop {
        position: fixed;
        top: 0;
        bottom: 0;
        left: 0;
        right: 0;
        overflow: hidden;
        display: flex;
        width: 100%;
        max-width: 800px;
        height: fit-content;
        margin: auto;
        animation-name: slideIn;
        animation-duration: 0.4s;
        background: #fff;
        border-radius: 8px;
      }
      
      .dy-popin-desktop-content {
        padding: 40px;
        text-align: center;
        font-family: RimowaGroteskLight,Arial,sans-serif;
  
      }
      
      .dy-popin-desktop-image {
        position: relative;
        overflow: hidden;
        flex: 1 0 48%;
        background: #93bad1;
      }
      
      .dy-popin-desktop-image img {
        position: absolute;
        margin: auto;
        max-height: 130%;
        min-height: 100%;
        width: 100%;
      
      }
      
      .dy-popin-desktop-content .close {
        position: absolute;
        right: 4px;
        top: 4px;
        overflow: hidden;
        width: 33px;
        height: 33px;
        padding: 8px;
        background: transparent;
      }
      
      .dy-popin-desktop-content h3 {
        margin: 0;
        font-size: 11px;
        font-weight: normal;
        color: #bbb7b0;
        text-transform: uppercase;
        letter-spacing: 3px;    
      }
      
      .dy-popin-desktop-content h2 {
        margin: 18px 0;
        font-size: 22px;
        font-weight: normal;
        letter-spacing: 1px;
      }
      
      .dy-popin-desktop-content p {
        font-size: 16px;
      }
      
      #dy-popin-desktop form [name=dy-popin-email-field] {
        margin: 25px 0 1px 0;    
      }
      
      #dy-popin-desktop form .genders {
        display: flex;
        margin: 4px 0;
      }
      
      #dy-popin-desktop form .genders label {
        display: flex;
        align-items: center;
        margin-right: 10px;
        line-height: 1;
      }
      
      #dy-popin-desktop form .dy-popin-country {
        text-align: left;
      }
        
      #dy-popin-desktop form input[type="checkbox"] {
        display: none;
      }
      
      #dy-popin-desktop .two-fields {
        display: flex;
        justify-content: space-between;
        margin: 1px 0 15px;
      }
      
      #dy-popin-desktop .two-fields input {
        width: 48%;
      }
      
      #dy-popin-desktop form input[type="checkbox"]+label {
        position: relative;
        margin-top: 15px;
        padding-left: 25px;
        color: #484848;
        font-size: 13px;
        line-height: 1.4;
        text-align: left;
        cursor: pointer;
      }
      
      #dy-popin-desktop form input[type="checkbox"]+label:before {
        content: '';
        display: block;
        position: absolute;
        top: 2px;
        left: 0;
        border: 1px solid #ddd;
        border-radius: 2px;
        width: 14px;
        height: 14px;
        background: #f7f5f4;
      }
      
      #dy-popin-desktop form input[type="checkbox"]+label:after {
        content: "\\e92e";
        position: absolute;
        top: 6px;
        left: 3px;
        line-height: 1;
        color: #000;
        font-family: icomoon;
        font-size: .7em;
        font-style: normal;
        font-weight: 400;
        font-variant: normal;
        text-transform: none;
        opacity: 0;
        -webkit-transform: scale(0);
        transform: scale(0);
        transition: all .2s;
      }
      
      #dy-popin-desktop form input[type="checkbox"]:checked+label:after {
        opacity: 1;
        transform: scale(1);
      }
      
      #dy-popin-desktop form input[type="submit"] {
        margin-top: 30px;
        border: none;
        border-radius: 4px;
        padding: 0 8px;
        width: 100%;
        height: 44px;
        line-height: 44px;
        background: #000;
        color: #fff;
        font-size: 11px;
        text-align: center;
        text-transform: uppercase;
        letter-spacing: 2px;
        cursor: pointer;
      }
      
      #dy-popin-desktop form .errors {
        margin: 10px 0 0 0;
        color: red;
      }
      
      #dy-popin-desktop form .errors p {
        margin: 0;
      }
      
      #dy-popin-desktop form .success {
        position: relative;
        margin: 20px 0 0 0;
        font-size: 15px;
      }
      
      #dy-popin-desktop form .success:after {
        font-family: icomoon!important;
        speak: none;
        font-style: normal;
        font-weight: 400;
        font-variant: normal;
        text-transform: none;
        line-height: 1;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        content: "";
        position: absolute;
        top: 50%;
        right: 0;
        transform: translateY(-50%);
        font-size: .8em;
        color: #27A54C;
        width: auto;    
      }
      
      @keyframes slideIn {
        from {top: -300px; opacity: 0}
        to {top: 0; opacity: 1}
      }
    `;
    document.head.appendChild(style);

    var texts = {
        en: {
            titles: ["Before you go", "Let's connect"],

            subtitle:
                "Stay tuned to what’s coming up next and be the first to learn about our new collections, latest collaborations, and special events.",
            placeholders: {
                genders: ["Mr", "Mrs", "Ms"],
                email: "Email Address*",
                first_name: "First Name*",
                last_name: "Last Name*",
            },

            tickbox:
                "I consent to RIMOWA processing my personal data in order to send personalized marketing material in accordance with the consent form and the privacy policy.",
            cta: "'Sign up to our Newsletter'",
            success: "Thanks for subscribing",
            errors: {
                empty: {
                    email: "Please enter your email address.",
                    first_name: "Please enter your first name.",
                    last_name: "Please enter your last name.",
                },

                invalid: "Please enter a valid email address.",
                subscribed: "You already subscribed for the newsletter.",
                consent: "Please accept the data policy to subscribe to our newsletter.",
            },
        },

        it: {
            titles: ["Prima di andare via,", " restiamo in contatto"],

            subtitle:
                "Resta aggiornato sulle novità e sii il primo a sapere delle nostre nuove collezioni, delle ultime collaborazioni e degli eventi speciali.",
            placeholders: {
                genders: ["Sig.", "Sig.ra", "Sig.na"],
                email: "Indirizzo e-mail*",
                first_name: "Nome*",
                last_name: "Cognome*",
            },

            tickbox:
                "Acconsento al trattamento dei miei dati personali da parte di RIMOWA per poter ricevere materiale di marketing personalizzato in conformità con l'Informativa sulla privacy.",
            cta: "'Iscriviti alla nostra Newsletter'",
            success: "Ti ringraziamo per esserti iscritto.",
            errors: {
                empty: {
                    email: "Inserisci il tuo indirizzo e-mail.",
                    first_name: "Inserisci il tuo nome.",
                    last_name: "Inserisci il tuo cognome.",
                },

                invalid: "Inserisci un indirizzo e-mail valido.",
                subscribed: "Sei già iscritto alla newsletter.",
                consent:
                    "Accetta la politica in materia di dati personali per iscriverti alla nostra newsletter.",
            },
        },

        nl: {
            titles: ["Blijf op de hoogte ", " voordat u vertrekt"],

            subtitle:
                "Ontvang al onze nieuwtjes en wees als eerste op de hoogte van onze nieuwe collecties, de nieuwste samenwerkingen en speciale evenementen.",
            placeholders: {
                genders: ["Dhr.", "Mvr"],
                email: "E-mailadres*",
                first_name: "Voornaam*",
                last_name: "Achternaam*",
            },

            tickbox:
                "Ik geef RIMOWA toestemming om mijn persoonlijke gegevens te verwerken om gepersonaliseerd marketingmateriaal te sturen in overeenstemming met het toestemmingsformulier en het privacybeleid.",
            cta: "'Meld u aan voor onze Nieuwsbrief'",
            success: "Bedankt voor uw aanmelding",
            errors: {
                empty: {
                    email: "Voer uw e-mailadres in.",
                    first_name: "Voer uw voornaam in.",
                    last_name: "Voer uw achternaam in.",
                },

                invalid: "Voer een geldig e-mailadres in.",
                subscribed: "U heeft zich al aangemeld voor de nieuwsbrief.",
                consent: "Accepteer het gegevensbeleid om u aan te melden voor onze nieuwsbrief.",
            },
        },

        fr: {
            titles: ["Avant de partir", "Restons en contact"],

            subtitle:
                "Tenez-vous informé des actualités RIMOWA et soyez le premier à découvrir nos nouvelles collections, nos dernières collaborations et nos événements spéciaux.",
            placeholders: {
                genders: ["Mr.", "Mme", "Melle"],
                email: "Adresse e-mail*",
                first_name: "Prénom*",
                last_name: "Nom*",
            },

            tickbox:
                "Je consens à ce que RIMOWA traite mes données personnelles afin d'envoyer des offres marketing personnalisées conformément au formulaire de consentement et à la politique de confidentialité.",
            cta: "'S&#39;inscrire à notre Newsletter'",
            success: "Merci d’avoir souscrit à notre newsletter.",
            errors: {
                empty: {
                    email: "Veuillez indiquer votre adresse email.",
                    first_name: "Veuillez indiquer votre prénom.",
                    last_name: "Veuillez indiquer votre nom de famille.",
                },

                invalid: "Veuillez indiquer une adresse email valide.",
                subscribed: "Vous êtes déjà inscrit à la newsletter.",
                consent:
                    "Merci d'accepter la politique sur les données pour vous inscrire à la newsletter.",
            },
        },

        de: {
            titles: ["Bevor Sie gehen …", "Wir haben da noch was für Sie!"],

            subtitle:
                "Erfahren Sie alle Neuigkeiten und erhalten Sie Infos aus erster Hand zu neuen Kollektionen, Kollaborationen und besonderen Events.",
            placeholders: {
                genders: ["Herr", "Frau"],
                email: "E-mail-Adresse*",
                first_name: "Vorname*",
                last_name: "Nachname*",
            },

            tickbox:
                "Ich bin damit einverstanden, dass RIMOWA meine persönlichen Daten verarbeitet, um personalisierte Werbematerialien in Übereinstimmung mit dem Einwilligungsformular und der Datenschutzerklärung zu senden.",
            cta: "'Registriere dich für unseren Newsletter'",
            success: "Vielen Dank, dass Sie unseren Newsletter abonniert haben.",
            errors: {
                empty: {
                    email: "Geben sie bitte ihre email-adresse ein.",
                    first_name: "Bitte Geben Sie Ihren Vornamen Ein.",
                    last_name: "Bitte geben sie ihren nachnamen ein.",
                },

                invalid: "Bitte geben sie eine gültige e-mail-adresse ein",
                subscribed: "Sie haben sich für den Newsletter bereits angemeldet.",
                consent: "Bitte akzeptieren sie die datenpolitik, um unseren newsletter abonnieren",
            },
        },

        ja: {
            titles: ["ご出発前に", "RIMOWAとつながりませんか？"],

            subtitle:
                "最新コレクション・コラボレーション・スペシャルイベントについてご案内します。 ",
            placeholders: {
                genders: ["氏", "夫人", "ミス"],
                email: "Eメールアドレス*",
                first_name: "名*",
                last_name: "姓*",
            },

            tickbox:
                "私はRIMOWAの 利用規約 とプライバシーポリシーに同意し、個人情報を委ねパーソナライズされたマーケティングを受けることを認めます。",
            cta: "'ニュースレターを購読する'",
            success: "ニュースレターにご登録いただき、ありがとうございます。",
            errors: {
                empty: {
                    email: "メールアドレスを入力してください。",
                    first_name: "最初の名前を入力してください.",
                    last_name: "あなたの姓を入力.",
                },

                invalid: "有効なメールアドレスを入力してください。",
                subscribed: "ニュースレター登録済みです。",
                consent: "ニュースレターを購読するには、データポリシーに同意してください。",
            },
        },

        zh: {
            titles: ["在您离开之前", "与您分享更多资讯"],

            subtitle: "敬请关注接下来的新品，率先了解我们的新系列、最新合作及特别活动。",
            placeholders: {
                genders: ["先生", "夫人", "女士"],
                email: "电子邮件地址*",
                first_name: "名字*",
                last_name: "姓氏*",
            },

            tickbox: "我同意RIMOWA根据同意书和隐私政策处理我的个人信息，以便发送个性化的宣传材料。",
            cta: "注册我们的时事通讯",
            success: "感谢订阅我们的邮件。",
            errors: {
                empty: {
                    email: "请输入有效的电子邮件地址。",
                    first_name: "请输入您的名字。",
                    last_name: "请输入您的姓氏。",
                },

                invalid: "请输入有效的电子邮件地址。",
                subscribed: "您已成功订阅品牌信息。",
                consent: "请接受数据政策以订阅我们的新闻通讯。",
            },
        },
    };

    function init() {
        var language = /^https:\/\/www\.rimowa\.com\/([a-z]{2})\/(en|fr|de|ja|zh)\//gi.exec(
            window.location.href
        );
        var text = texts[language[2]];
        createModal(text, language);
    }

    init();

    function createModal(text, language) {
        var modalHTMLString =
            "" +
            "<div id='dy-popin-desktop'>" +
            "<div class='dy-popin-desktop-image'>" +
            "<img src='https://production-eco-rimowa.demandware.net/on/demandware.static/-/Library-Sites-RimowaSharedLibrary/default/v33d718c272aeaddb87baeb82d10c452b7507cfd7/images/RENTENTION_032021.jpg'>" +
            "</div>" +
            "<div class='dy-popin-desktop-content'>" +
            '<button class=\'close\'><svg viewPort="0 0 12 12" version="1.1"      xmlns="http://www.w3.org/2000/svg"><line x1="1" y1="16" x2="16" y2="1" stroke="black" stroke-width="1"/> <line x1="1" y1="1" x2="16" y2="16" stroke="black" stroke-width="1"/></svg></button>' +
            "<h3>" +
            text.titles[0] +
            "</h3>" +
            "<h2>" +
            text.titles[1] +
            "</h2>" +
            "<p>" +
            text.subtitle +
            "</p>" +
            "<form>" +
            "<input type='text' name='dy-popin-email-field' placeholder='" +
            text.placeholders.email +
            "'>" +
            "<div class='additionnal-fields hidden'>" +
            "<div class='genders'>" +
            "<label><input type='radio' name='dy-popin-genders-field' value='1'><span>" +
            text.placeholders.genders[0] +
            "</span></label>" +
            "<label><input type='radio' name='dy-popin-genders-field' value='2'><span>" +
            text.placeholders.genders[1] +
            "</span></label>" +
            //"<label><input type='radio' name='dy-popin-genders-field' value='3'><span>" + text.placeholders.genders[2] + "</span></label>" +
            "</div>" +
            "<div class='two-fields'>" +
            "<input type='text' name='dy-popin-first-name-field' placeholder=" +
            text.placeholders.first_name +
            ">" +
            "<input type='text' name='dy-popin-last-name-field' placeholder=" +
            text.placeholders.last_name +
            ">" +
            "</div>" +
            "<div class='dy-popin-country'></div>" +
            "</div>" +
            "<input type='checkbox' name='dy-popin-consent-field' id='dy-popin-consent-field'>" +
            "<label for='dy-popin-consent-field'>" +
            text.tickbox +
            "</label>" +
            "<div class='errors'></div>" +
            "<p class='success hidden'>" +
            text.success +
            "</p>" +
            "<input type='submit' value=" +
            text.cta +
            ">" +
            "</form>" +
            "</div>" +
            "</div>";

        var overlay = document.createElement("div");
        overlay.id = "dy-popin-desktop-overlay";
        document.body.appendChild(overlay);

        overlay.innerHTML = modalHTMLString;

        var modalOverlay = document.querySelector("#dy-popin-desktop-overlay");

        addErrors(text);
        addEvents(modalOverlay, language);
        appendCountrySelector(modalOverlay);
    }

    function addEvents(modalOverlay, language) {
        window.addEventListener("click", function (e) {
            if (e.target === modalOverlay) {
                modalOverlay.style.display = "none";
                send_event("exitPopin");
            }
        });

        document
            .querySelector("#dy-popin-desktop-overlay .close")
            .addEventListener("click", function () {
                modalOverlay.style.display = "none";
                send_event("exitPopin");
            });

        document
            .querySelector('input[name="dy-popin-email-field"]')
            .addEventListener("focus", function () {
                document.querySelector(".additionnal-fields").classList.remove("hidden");
            });

        document
            .querySelector(".dy-popin-desktop-content form")
            .addEventListener("submit", function (e) {
                e.preventDefault();

                validateAndSendForm(modalOverlay, language);
            });

        document.addEventListener("mousemove", catchClientY);
    }

    function catchClientY(e) {
        if (e.clientY < 10) {
            fireTheModal();
            document.removeEventListener("mousemove", catchClientY);
        }
    }

    function fireTheModal() {
        var modalOverlay = document.querySelector("#dy-popin-desktop-overlay");
        modalOverlay.style.display = "block";
        send_event("displayed");
        localStorage.setItem("exit_popin_checkout_seen", "true");
    }

    function validateAndSendForm(modalOverlay, language) {
        var email = document.querySelector('input[name="dy-popin-email-field"]').value.trim();
        var first_name = document
            .querySelector('input[name="dy-popin-first-name-field"]')
            .value.trim();
        var last_name = document
            .querySelector('input[name="dy-popin-last-name-field"]')
            .value.trim();
        var consent_checked = document.querySelector(
            'input[name="dy-popin-consent-field"]'
        ).checked;
        var email_regex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/g;

        var is_error = {
            "empty-email": email === "",
            invalid: email !== "" && !email_regex.test(email),
            "empty-first_name": first_name === "",
            "empty-last_name": last_name === "",
            consent: first_name !== "" && last_name !== "" && !consent_checked,
        };

        Object.keys(is_error).map(function (key) {
            document
                .querySelector(".dy-popin-desktop-content p.error-" + key)
                .classList[is_error[key] ? "remove" : "add"]("hidden");
            return;
        });

        if (
            !Object.values(is_error).find(function (value) {
                return value;
            })
        ) {
            var url = "https://www.rimowa.com/on/demandware.store/Sites-Rimowa-Site/"
                .concat(language[2], "_")
                .concat(language[1].toUpperCase(), "/Newsletter-HandleForm");
            var datas = {
                dwfrm_newsletter_email: email,
                dwfrm_newsletter_firstName: first_name,
                dwfrm_newsletter_lastName: last_name,
                // dwfrm_newsletter_country: language[1].toUpperCase(),
                dwfrm_newsletter_country: $("#dy-popin-desktop-overlay .input-select.country")
                    .find(":selected")
                    .val(),
                dwfrm_newsletter_dataprivacyconsent: consent_checked,
                dwfrm_newsletter_securekey: document.querySelector(
                    'input[name="dwfrm_newsletter_securekey"]'
                ).value,
            };

            var xhrKlaviyoIdentify = new XMLHttpRequest();
            var urlKlaviyoIdentify = "https://a.klaviyo.com/api/identify?data=";
            urlKlaviyoIdentify += btoa(
                unescape(
                    encodeURIComponent(
                        JSON.stringify({
                            token: "QL2TLT",
                            properties: {
                                $email: email,
                                $first_name: first_name,
                                $last_name: last_name,
                            },
                        })
                    )
                )
            );
            urlKlaviyoIdentify += "&i=1";
            xhrKlaviyoIdentify.open("GET", urlKlaviyoIdentify, true);
            xhrKlaviyoIdentify.send();

            var xhrKlaviyoTrack = new XMLHttpRequest();
            var urlKlaviyoTrack = "https://a.klaviyo.com/api/track?data=";
            urlKlaviyoTrack += btoa(
                unescape(
                    encodeURIComponent(
                        JSON.stringify({
                            event: "Newsletter Subscription",
                            token: "QL2TLT",
                            properties: {
                                email: email,
                                civility: "Mr",
                                firstName: first_name,
                                lastName: last_name,
                                country: $("#dy-popin-desktop-overlay .input-select.country")
                                    .find(":selected")
                                    .val(),
                                language: language[2],
                                date: new Date(),
                                subscriptionLocation: "desktop_retention_popin",
                                $use_ip: true,
                                $is_session_activity: true,
                            },
                            customer_properties: {
                                $email: email,
                                $first_name: first_name,
                                $last_name: last_name,
                            },
                        })
                    )
                )
            );
            urlKlaviyoTrack += "&i=1";
            xhrKlaviyoTrack.open("GET", urlKlaviyoTrack, true);
            xhrKlaviyoTrack.send();

            var xhr = new XMLHttpRequest();

            xhr.open("POST", url, true);
            xhr.setRequestHeader("Content-type", "application/x-www-form-urlencoded");

            xhr.onreadystatechange = function () {
                if (
                    xhr.readyState === 4 &&
                    xhr.status === 200 &&
                    JSON.parse(xhr.responseText).success
                ) {
                    document
                        .querySelector(".dy-popin-desktop-content .success")
                        .classList.remove("hidden");
                    document
                        .querySelector('#dy-popin-desktop form input[type="submit"]')
                        .classList.add("hidden");
                    document.querySelector('input[name="dy-popin-email-field"]').value = "";
                    send_event("validationPopin");
                    finishDisplay(modalOverlay);
                }
            };

            xhr.send(
                Object.keys(datas)
                    .map(function (key) {
                        return "".concat(key, "=").concat(datas[key]);
                    })
                    .join("&")
            );
        }
    }

    function addErrors(text) {
        document.querySelector(".dy-popin-desktop-content .errors").innerHTML = Object.keys(
            text.errors
        )
            .map(function (key) {
                return typeof text.errors[key] === "object"
                    ? Object.keys(text.errors[key])
                          .map(function (k) {
                              return (
                                  "<p class='error-" +
                                  key +
                                  "-" +
                                  k +
                                  " hidden'>" +
                                  text.errors[key][k] +
                                  "</p>"
                              );
                          })
                          .join("")
                    : "<p class='error-" + key + " hidden'>" + text.errors[key] + "</p>";
            })
            .join("");
    }

    function appendCountrySelector(modalOverlay) {
        var selectCountryFromFooter = document
            .querySelector("#footer-benefits .input-select.country")
            .cloneNode(true);
        modalOverlay.querySelector(".dy-popin-country").appendChild(selectCountryFromFooter);
        $("#dy-popin-desktop-overlay .input-select.country").select2();
    }

    function finishDisplay(modalOverlay) {
        setTimeout(function () {
            modalOverlay.style.display = "none";
        }, 5000);
    }

    function send_event(event_name) {
        window.dataLayer.push({
            event: "abTasty",
            testabName: "testPopin",
            testabVariation: event_name,
        });
    }
}
