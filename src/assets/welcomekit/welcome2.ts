export const WELCOME_KIT_TEMPLATE = `<!DOCTYPE html>
<html lang="en">
  <meta charset="UTF-8" />
  <title>MCP Welcome Kit</title>
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">

  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">

  <style>
    body {
      font-family: "Inter", sans-serif;
      margin: 0;
      -webkit-user-select: text;
    -moz-user-select: text;
    -ms-user-select: text;
    user-select: text;
    }

    .p-100 {
      padding: 100px 75px;
    }


  </style>
  <script src=""></script>
  <body>
    <div style="margin: 0 auto; width: 100%">
      <!-- Page 1 - Start -->
      <style type="text/css">
        .inter {
          font-family: "Inter", sans-serif;
        }

        .montserrat {
          font-family: "Montserrat", sans-serif;
        }

        .poppins {
          font-family: "Poppins", sans-serif;
        }

        .white {
          color: #fff;
        }

        .primary {
          color: #0f4364;
        }

        .bg-primary {
          background-color: #0f4364;
          -webkit-print-color-adjust: exact;
        }

        .bg-process {
          background-color: #517d98;
          -webkit-print-color-adjust: exact;
        }

        .build-profile {
          background-color: #517d98;
          -webkit-print-color-adjust: exact;
        }

        p {
          margin: 0;
          padding: 0;
        }

        /* @media print {
          .bg-primary {
            background-color: #0f4364;
            -webkit-print-color-adjust: exact;
          }
        } */
      </style>
      <div id="page1-div" style="height:800px; page-break-before: always;" class="bg-primary white p-100">
        <img src='https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/Horizontal-WhiteGreen-Tagline.png' alt="Horizontal-WhiteGreen-Tagline" height="75px" />
        <div>
          <div style="display: grid; 
          /* grid-template-columns: 40% 60%; */
          position: relative;">
            <div>
              <p style="font-size: 60px; line-height: 70px; margin-top: 3rem; margin-bottom: 2rem" class="montserrat">
                <b>Supporting your</b>
                <br />
                <b>coaching journey</b>
              </p>
              <p style="font-size: 48px; line-height: 56px;" class="inter"> Get started with your <br /> sessions SESSIONS_COUNT_4 x SESSION_PACKAGE_MINUTES_5 minutes </p>
            </div>
            <div style="position: absolute; right: 0; width: 959px; top: -75px">
              <img width="100%" height="auto" src='https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/home.png' alt="Home" />
            </div>
          </div>
        </div>
      </div>
      <!-- Page 1 - End -->


    <!-- Page 2 - Start -->
    <style type="text/css"></style>
    <div id="page2-div" style="height: 1000px; page-break-before: always;">
      <div style="background-color: #e2f3f4;  -webkit-print-color-adjust: exact; height: 20px;"></div>
      <div style="padding: 50px 100px 75px;">
        <img src='https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/Horizontal-Blue-Tagline.png' alt="Horizontal-Blue-Tagline" height="75px" />
        <p style="font-size: 40px; line-height: 46px; margin-top: 2rem; margin-bottom: 2rem; font-family: 'Poppins', sans-serif; font-weight: 700; color:#265c7e">A message from our founders...</p>
        <p style="font-size: 26px; color: #0f4364; line-height: 37px;">Hi COACHEE_NAME_1, <br />
          <br /> We're Paul Emslie and Claudia Day and we'd like to welcome you to this opportunity in support of your personal & professional growth. 1-1 coaching is an immensely powerful support which provides a safe, confidential space where your coach will facilitate you to move forward both professionally and personally. We hope you enjoy the experience, learn lots and continue to grow and develop as a valued leader in your business. <br />
          <br /> If we can be of any help through the process please feel free to reach out directly to us at <br />
          <br />
          <span style="color: #4bb7ba; font-weight: bold;">paul@mycoacingplace.com</span>
          <br />
          <span style="color: #4bb7ba; font-weight: bold;">claudia@mycoachingplace.com</span>
          <br />
          <br /> Kind regards,
        </p>
        <br />
        <br />
        <div style="display: flex;">
          <div>
            <img src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/paul_sign.png" alt="paulphoto" />
          </div>
          <div style="margin-left: 1rem;">
            <img src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/claudia_sign.png" alt="claudiaphoto" />
          </div>
        </div>
      </div>
    </div>
    <!-- Page 2 - End -->

    <!-- Page 3 - Start -->
    <style type="text/css"></style>
    <div id="page3-div" style="height: 850px;  background-color: #e2f3f4; page-break-before: always; padding: 100px 100px 50px 100px">
      <div style="position: relative;">
        <p style="font-size: 56px; line-height: 65px; margin-bottom: 2rem; font-family: 'Poppins', sans-serif; font-weight: bold; color:#265c7e; text-align: center;">Hundreds of coaches on the platform </p>
        <img width="90px" height="90px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/short_logo.png" alt="short_logo" style="position: absolute; right: -40px; top:-40px" />
      </div>
      <div style="display: grid; grid-template-columns: 50% 50%; margin: 5rem">
        <div style="display: flex; border-bottom: 1px solid #FFF; border-right: 1px solid #FFF; padding: 3rem 3rem 3rem 0">
          <img width="70px" height="70px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/building.png" alt="building" />
          <div style="margin-left: 30px;">
            <p class="poppins" style="font-weight: bold; font-size: 32px; line-height: 44px; color:#0f4364">Top Accredited Programs</p>
            <p style="margin-top: 1rem; font-size: 24px; line-height: 33px; color:#0f4364; font-weight: 500; ">Coaches on our platform train with the top providers, including: Henley Business School [ranked #1 & #8 in the world]*, Hult Ashridge, Barefoot Coaching, Tavistock Consulting.</p>
          </div>
        </div>
        <div style="display: flex; border-bottom: 1px solid #FFF; border-left: 1px solid #FFF; padding: 3rem 3rem 3rem 3rem;">
          <img width="70px" height="70px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/leadership.png" alt="leadership" />
          <div style="margin-left: 30px;">
            <p class="poppins" style="font-weight: bold; font-size: 32px; line-height: 44px; color:#0f4364">Leadership Experience</p>
            <p style="margin-top: 1rem; font-size: 24px; line-height: 33px;  color:#0f4364 ; font-weight: 500;">The coaches have an average of 20+ years of career experience. Mostly private sector and a combination of plc, PE, VC, start-ups, with the majority having held (or currently holding) snr leadership positions.</p>
          </div>
        </div>
        <div style="display: flex; border-top: 1px solid #FFF; border-right: 1px solid #FFF;padding: 3rem 3rem 3rem 0">
          <img width="70px" height="70px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/globe_asia.png" alt="globe_asia" />
          <div style="margin-left: 30px;">
            <p class="poppins" style="font-weight: bold; font-size: 32px; line-height: 44px; color:#0f4364">Diverse Nationalities</p>
            <p style="margin-top: 1rem; font-size: 24px; line-height: 33px;  color:#0f4364 ; font-weight: 500; ">Coaches on the platform come from a broad range of nationalities and ethnicities, covering Europe, Asia, Africa and the Americas.</p>
          </div>
        </div>
        <div style="display: flex; border-top: 1px solid #FFF; border-left: 1px solid #FFF; padding: 3rem 3rem 3rem 3rem;">
          <img width="70px" height="70px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/person_play.png" alt="person_play" />
          <div style="margin-left: 30px;">
            <p class="poppins" style="font-weight: bold; font-size: 32px; line-height: 44px; color:#0f4364">Diverse Industries and roles</p>
            <p style="margin-top: 1rem; font-size: 24px; line-height: 33px; color:#0f4364; font-weight: 500;">From CEO to CTO, from head of L&D to CPO, coaches on the platform come from a wide variety of industries and roles, many with an international focus.</p>
          </div>
        </div>
      </div>
      <p style="
         margin-top: 4rem;
          font-size: 20px;
          line-height: 28px;
          font-family: 'Inter', sans-serif; 
          text-align: center;
        ">
        <a style="color: #4bb7ba; font-weight: 500; text-decoration: none;" href="https://www.henley.ac.uk/news/2022/ft-executive-education-ranking-2022" target="_blank">* https://www.henley.ac.uk/news/2022/ft-executive-education-ranking-2022</a>
      </p>
    </div>
    <!-- Page 3 - End -->

    <!-- Page 4 - Start -->
    <style type="text/css">
      .goals {
        /* border-top: 1px solid black;
            border-left: 1px solid black; */
      }

      .goals>div {
        /* padding: 25px; */
        text-align: center;
        border-right: 2px solid #e2f3f4;
      }

      .goals>div.first_column {
         padding: 25px 50px 25px 5px;
      }

      .goals>div.second_column {
         padding: 25px 50px 25px 50px;
      }


      .goals>div.third_column {
         padding: 25px 5px 25px 50px;
      }

      

      .goals .border-none {
        border: none;
      }

      .container {
        width: 80%;
      }

      .step {
        padding: 10px;
        display: flex;
        flex-direction: row;
        justify-content: flex-start;
      }

      .v-stepper {
        position: relative;
        /*   visibility: visible; */
      }

      /* regular step */
      .step .circle {
        background-color: white;
        border: 3px solid gray;
        border-radius: 100%;
        width: 65px;
        /* +6 for border */
        height: 65px;
        /* display: inline-block; */
        display: flex;
        justify-content: center;
        align-items: center;
        font-family: "montserrat", sans-serif;
        font-size: 32px;
        color: #FFF;
        z-index: 9;
        font-weight: bold;
      }

      .step .line {
        top: 70px;
        left: 32px;
        /*   height: 120px; */
        height: 100%;
        position: absolute;
        border-left: 3px dashed #4bb7ba;
      }

      .step.completed .circle {
        visibility: visible;
        background-color: #4bb7ba;
        -webkit-print-color-adjust: exact;
        border-color: #4bb7ba;
      }

      .step.completed .line {
        border-left: 3px dashed #4bb7ba;
      }

      /* .step.active .circle {
visibility: visible;
  border-color: rgb(6,150,215);
} */
      .step.empty .circle {
        visibility: hidden;
      }

      .step.empty .line {
        /*     visibility: hidden; */
        /*   height: 150%; */
        top: 0;
        height: 150%;
      }

      .step:last-child .line {
        border-left: 3px dashed white;
        z-index: -1;
        /* behind the circle to completely hide */
      }

      .content {
        margin-left: 25px;
        display: inline-block;
        font-size: 36px;
        color: #0f4364
      }
    </style>
    <div id="page4-div" style="height: 1000px; page-break-before: always;">
      <div class="bg-process" style="display: flex; padding: 0 100px 0 50px; height: 80px; align-items:center; color: #FFF; justify-content: space-between;">
        <div class="poppins" style="font-size: 23px; line-height: 33px; font-weight: bold; display: flex; align-items: center;">
          <img width="40px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/fact_check.png" alt="fact_check" style="margin-right: 8px;"/> SIMPLE PROCESS
        </div>
        <div class="poppins" style="font-size: 32px; line-height: 44px; font-weight: bold;"> CREATING CONNECTIONS </div>
        <div style="width: 25px; height: 25px; border-radius: 100%; background-color: #0f4364; -webkit-print-color-adjust: exact;"></div>
        <div class="poppins" style="font-size: 32px; line-height: 44px; font-weight: bold;"> INSPIRING CHANGE </div>
        <div style="width: 25px; height: 25px; border-radius: 100%; background-color: #0f4364; -webkit-print-color-adjust: exact;"></div>
        <div class="poppins" style="font-size: 32px; line-height: 44px; font-weight: bold;"> CHANGING LIVES </div>
      </div>
      <div style="padding: 50px 100px">
        <div style="display: grid; grid-template-columns: 60% 40%;">
          <div>
            <p style="font-size: 56px; line-height: 78px; font-weight: bold; color: #265c7e;" class="poppins"> How to register on </p>
            <p style="font-size: 42px; line-height: 59px; font-weight: bold; margin-bottom: 2rem; color: #265c7e;" class="montserrat">My Coaching Place </p>
            <!-- Stepper Start -->
            <div class="container">
              <!-- completed -->
              <div class="step completed" style="min-height: 170px;">
                <div class="v-stepper">
                  <div class="circle">1</div>
                  <div class="line"></div>
                </div>
                <div class="content montserrat" style="font-weight: 700;"> Go to <span style="font-weight: bold; color:#4bb7ba">
                    <a target="_blank" href="COACHEE_REGISTER_URL_3" style="color: #4ab6b9; text-decoration: none; cursor: pointer;">this link</a>
                  </span>
                  <br />and register using your code
                </div>
              </div>
              <!-- active -->
              <div class="step completed" style="min-height: 200px;">
                <div class="v-stepper">
                  <div class="circle">2</div>
                  <div class="line"></div>
                </div>
                <div class="content" style=" line-height: 44px;">
                  <span class="Inter" style="font-size: 32px; line-height: 44px;">Enter your unique access code</span>
                  <br />
                  <div class="montserrat" 
                    style="font-size: 37px; line-height: 52px; font-weight: bold; color:#4bb7ba; -webkit-user-select: text;
    -moz-user-select: text;
    -ms-user-select: text;
    user-select: text;">ORGANIZATION_VERTICAL_CODE_2</div>
                  <span class="Inter" style="font-size: 26px; line-height: 37px;">This code gives SESSIONS_COUNT_4 x SESSION_PACKAGE_MINUTES_5 minutes</span>
                </div>
              </div>
              <!-- regular -->
              <div class="step completed">
                <div class="v-stepper">
                  <div class="circle">3</div>
                  <div class="line"></div>
                </div>
                <div class="content Inter" style="font-size: 32px; line-height: 44px;"> Complete your profile and choose from <br />the coaches best matched to your <br /> profile </div>
              </div>
            </div>
            <!-- Stepper Start -->
          </div>
          <div>
            <div style="background-color: #e2f3f4; -webkit-print-color-adjust: exact; padding: 50px 40px; min-height: 400px; width: 606px; ">
              <p class="montserrat" style="font-size: 37px; line-height: 52px; color: #0f4364; font-weight: bold; margin-bottom: 2rem;">Tips before going on <br /> your coaching journey </p>
              <ul style="font-size: 24px; line-height: 33px; color: #0f4364" class="poppins">
                <li style="padding-bottom: 1rem;">Take the time to reflect on your past six months, what has gone well in your personal and profesional life and what could have been better?</li>
                <li style="padding-bottom: 1rem;">What would be the most meaningful goals that you could work towards? The ones that would make the biggest difference to you personally and to those around you? </li>
                <li> Discuss these with your line manager and agree on anything else you would like to achieve</li>
              </ul>
            </div>
            <div style="display: flex; font-size: 24px; line-height: 26px; font-weight: bold; text-transform: uppercase; color: #43b4be; margin-top: 6rem; justify-content: flex-end; align-items: center;" class="poppins">Examples on the next page <img width="35px" style="margin-left: 1rem;" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/arrow_right_alt.png" alt="arrow_right_alt" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- Page 4 - End -->

    <!-- Page 5 - Start -->
    <style type="text/css"></style>
    <div id="page5-div" style="min-height: 1000px; page-break-before: always;">
      <div class="p-100">
        <div style="position: relative;">
          <p style="font-size: 45px; line-height: 53px; margin-bottom: 4rem; font-family: 'Poppins', sans-serif; font-weight: bold; color:#265c7e">Some example goals for your coaching</p>
          <img width="90px" height="90px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/short_logo.png" alt="short_logo" style="position: absolute; right: -20px; top:-50px" />
        </div>
        <div class="goals" style="margin-top: 1rem; display: grid; grid-template-columns: 32% 36% 32%;">
          <div class="first_column">
            <div style="display: flex; align-items: center; border-bottom: 2px solid #e2f3f4; width: 100%;  padding-bottom: 2rem;">
              <img width="77px" height="77px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/check_circle.png" alt="check_circle" />
              <p style="margin-left: 1rem; font-size: 32px; line-height: 44px;  text-align: left; color: #0f4364; letter-spacing: 0.6px;">Enhance your <br /> Leadership Skills </p>
            </div>
          </div>
          <div class="second_column">
            <div style="display: flex; align-items: center; border-bottom: 2px solid #e2f3f4; width: 100%; padding-bottom: 2rem;">
              <img width="77px" height="77px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/check_circle.png" alt="check_circle" />
              <p style="margin-left: 1rem; font-size: 32px; line-height: 44px;  text-align: left; color: #0f4364; letter-spacing: 0.6px;">Increase your <br /> Confidence </p>
            </div>
          </div>
          <div class="third_column border-none">
            <div style="display: flex;  align-items: center;  border-bottom: 2px solid #e2f3f4; width: 100%; padding-bottom: 2rem;">
              <img width="77px" height="77px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/check_circle.png" alt="check_circle" />
              <p style="margin-left: 1rem; font-size: 32px; line-height: 44px; text-align: left; color: #0f4364; letter-spacing: 0.6px;">Manage uncertainty</p>
            </div>
          </div>
          <div class="first_column">
            <div style="display: flex;  align-items: center;  border-bottom: 2px solid #e2f3f4; width: 100%; padding-bottom: 2rem;">
              <img width="77px" height="77px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/check_circle.png" alt="check_circle" />
              <p style="margin-left: 1rem; font-size: 32px; line-height: 44px;  text-align: left; color: #0f4364; letter-spacing: 0.6px;">Build resilience</p>
            </div>
          </div>
          <div class="second_column">
            <div style="display: flex;  align-items: center;  border-bottom: 2px solid #e2f3f4; width: 100%; padding-bottom: 2rem;">
              <img width="77px" height="77px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/check_circle.png" alt="check_circle" />
              <p style="margin-left: 1rem; font-size: 32px; line-height: 44px;  text-align: left; color: #0f4364; letter-spacing: 0.6px;">Overcome any <br /> Self-doubt </p>
            </div>
          </div>
          <div class="third_column border-none">
            <div style="display: flex;  align-items: center;  border-bottom: 2px solid #e2f3f4; width: 100%; padding-bottom: 2rem;">
              <img width="77px" height="77px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/check_circle.png" alt="check_circle" />
              <p style="margin-left: 1rem; font-size: 32px; line-height: 44px;  text-align: left; color: #0f4364; letter-spacing: 0.6px;">Forward Planning </p>
            </div>
          </div>
          <div class="first_column">
            <div style="display: flex;  align-items: center; width:100% ">
              <img width="77px" height="77px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/check_circle.png" alt="check_circle" />
              <p style="margin-left: 1rem; font-size: 32px; line-height: 44px; text-align: left; color: #0f4364; letter-spacing: 0.6px;">Improve your <br /> Communication and <br /> presentation skills </p>
            </div>
          </div>
          <div class="second_column">
            <div style="display: flex;  align-items: center; width: 100% ">
              <img width="77px" height="77px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/check_circle.png" alt="check_circle" />
              <p style="margin-left: 1rem; font-size: 32px; line-height: 44px; text-align: left; color: #0f4364; letter-spacing: 0.6px;">Increase your ability <br /> to influence </p>
            </div>
          </div>
          <div class="third_column border-none">
            <div style="display: flex;  align-items: center; width: 100% ">
              <img width="77px" height="77px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/check_circle.png" alt="check_circle" />
              <p style="margin-left: 1rem; font-size: 32px; line-height: 44px;  text-align: left; color: #0f4364; letter-spacing: 0.6px;">Quicker & more <br /> successful role transition </p>
            </div>
          </div>
        </div>
        <div style="display: flex; font-size: 24px; line-height: 26px; font-weight: bold; text-transform: uppercase; color: #43b4be; margin-top: 6rem;  justify-content: flex-end; align-items: center;" class="poppins">FOLLOW STEPS ON THE NEXT PAGE <img width="35px" style="margin-left: 1rem;" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/arrow_right_alt.png" alt="arrow_right_alt" />
        </div>
      </div>
    </div>
    <!-- Page 5 - End -->

    <!-- Page 6 - Start -->
    <style type="text/css"></style>
    <div id="page6-div" style="height: 1000px; page-break-before: always;">
      <div class="bg-process" style="display: flex; padding: 0 100px 0 50px; height: 80px; align-items:center; color: #FFF; justify-content: space-between">
        <div class="montserrat" style="font-size: 24px; line-height: 33px; font-weight: bold; display: flex; align-items: center;">
          <img width="40px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/fact_check.png" alt="fact_check" style="margin-right: 8px;"/> SIMPLE PROCESS
        </div>
        <div class="poppins" style="font-size: 32px; line-height: 44px; font-weight: bold;"> CREATING CONNECTIONS </div>
        <div style="width: 25px; height: 25px; border-radius: 100%; background-color: #0f4364; -webkit-print-color-adjust: exact;"></div>
        <div class="poppins" style="font-size: 32px; line-height: 44px; font-weight: bold;"> INSPIRING CHANGE </div>
        <div style="width: 25px; height: 25px; border-radius: 100%; background-color: #0f4364; -webkit-print-color-adjust: exact;"></div>
        <div class="poppins" style="font-size: 32px; line-height: 44px; font-weight: bold;"> CHANGING LIVES </div>
      </div>
      <div style="padding: 100px ; color:#0f4364">
        <div style="display: grid; grid-template-columns: 45% 10% 45%; align-items: flex-start;">
          <div>
            <div style="display: flex; align-items:center; width: fit-content; padding-bottom: 2rem;">
              <img width="90px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/account_circle.png" alt="programs" />
              <p style="margin-left: 2rem; font-size: 24px;font-weight: 500; line-height: 27px;">Build your profile, including what you'd like to focus on and achieve through the coaching process </p>
            </div>
          </div>
          <div style="display: flex; align-items: flex-start; padding-bottom: 2rem; justify-content: center;">
            <img width="60px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/arrow_right_alt.png" alt="arrow_right_alt" />
          </div>
          <div>
            <div style="display: flex; align-items: center; width: fit-content; padding-bottom: 2rem;">
              <p style="margin-left:2rem; font-size: 24px; color: #4bb7ba; line-height: 27px;">Be as open and honest as possible about where you are and where you would like to get to. This will help to set you up for success. </p>
            </div>
          </div>
        </div>
        <div style="display: grid; grid-template-columns: 45% 10% 45%; align-items: flex-start;">
          <div>
            <div style="display: flex; align-items:center; width: fit-content; padding-bottom: 2rem;">
              <img width="90px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/hub.png" alt="programs" />
              <p style="margin-left: 2rem; font-size: 24px; font-weight: 500; line-height: 27px;">Press 'find me a coach' and you'll be presented with a selection of potential coaches matched to your profile for you to review. Decide who you would like to work with and send them a connection request</p>
            </div>
          </div>
          <div style="display: flex; align-items: center; padding-bottom: 2rem; justify-content: center;">
            <img width="60px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/arrow_right_alt.png" alt="arrow_right_alt" />
          </div>
          <div>
            <div style="display: flex; align-items: center; width: fit-content; padding-bottom: 2rem;">
              <p style="margin-left: 2rem; font-size: 24px; color: #4bb7ba;  line-height: 27px;">Initially. you will see three options and you can ‘view more’ to see a further 3 coach profiles. These are the coaches best matched to your individual profile and coaching requirements. Have a look at their profiles and choose the coach you’d like to connect with.</p>
            </div>
          </div>
        </div>
        <div style="display: grid; grid-template-columns:45% 10% 45%; align-items: flex-start;">
          <div>
            <div style="display: flex; align-items:center; width: fit-content; padding-bottom: 2rem;">
              <img width="90px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/target.png" alt="programs" />
              <p style="margin-left: 2rem; font-size: 24px; font-weight: 500; line-height: 27px;">Once they accept this request, arrange a chemistry call to get to know each and gauge if you both feel you'd like to work together.</p>
            </div>
          </div>
          <div style="display: flex; align-items: center; padding-bottom: 2rem; justify-content: center;">
            <img width="60px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/arrow_right_alt.png" alt="arrow_right_alt" />
          </div>
          <div>
            <div style="display: flex; align-items: center; width: fit-content; padding-bottom: 2rem;">
              <p style="margin-left: 2rem; font-size: 24px; color: #4bb7ba;  line-height: 27px;">The chemistry call is an opportunity to get to know each other, discuss what you’d like to work on and gauge whether you’re a good ‘fit’ to work together. If you feel this coach is not for you, you can break the connection and select another coach.</p>
            </div>
          </div>
        </div>
        <div style="display: grid; grid-template-columns:45% 10% 45%; align-items: flex-start;">
          <div>
            <div style="display: flex; align-items:center; width: fit-content; padding-bottom: 2rem;">
              <img width="90px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/partner_exchange.png" alt="partner_exchange" />
              <p style="margin-left: 2rem; font-size: 24px; font-weight: 500; line-height: 27px;">When you are happy with your coach, get started with your coaching package</p>
            </div>
          </div>
          <div style="display: flex; align-items: center; padding-bottom: 2rem; justify-content: center;">
            <img width="60px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/arrow_right_alt.png" alt="arrow_right_alt" />
          </div>
          <div>
            <div style="display: flex; align-items: center; width: fit-content; padding-bottom: 2rem;">
              <p style="margin-left: 2rem;  font-size: 24px; color: #4bb7ba;  line-height: 27px;">Sessions occur at agreed intervals, usually monthly, but can vary. If you have up a third of your coaching sessions and feel that it’s just not working for you, you can break the connection on the platform, select a new coach and start a new, full set of sessions.</p>
            </div>
          </div>
        </div>
        <div style="display: grid; grid-template-columns:45% 10% 45%; align-items: flex-start; margin-bottom: 1rem;">
          <div>
            <div style="display: flex; align-items:center; width: fit-content; padding-bottom: 2rem;">
              <img width="90px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/groups.png" alt="partner_exchange" />
              <p style="margin-left:2rem; margin-top: 0.5rem; font-size: 24px; font-weight: 500; line-height: 27px;">If you provide contact details for your ‘sponsor’ (if you have one) then the coach can facilitate their involvement</p>
            </div>
          </div>
          <div style="display: flex; align-items: center; padding-bottom: 2rem; justify-content: center;">
            <img width="60px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/arrow_right_alt.png" alt="arrow_right_alt" />
          </div>
          <div>
            <div style="display: flex; align-items: center; width: fit-content; padding-bottom: 2rem;">
              <p style="margin-left: 2rem; font-size: 24px; color: #4bb7ba;  line-height: 27px;">There are three options for involvement: at the start, a check-in with the coach in the middle and again after the last session.</p>
            </div>
          </div>
        </div>
        <div style="position: relative; top: -15px">
          <img width="90px" height="90px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/short_logo.png" alt="short_logo" style="position: absolute; right: -20px; top:20px" />
        </div>
      </div>
    </div>
    <!-- Page 6 - End -->

    <!-- Page 7 - Start -->
    <style type="text/css"></style>
    <div id="page7-div" style="page-break-before: always; min-height: 850px; background-color: #e2f3f4; -webkit-print-color-adjust: exact; padding: 50px 100px 100px">
      <div style="display: grid; grid-template-columns: 48% 48%; column-gap: 4%;">
        <div>
          <img src='https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/Horizontal-Blue-Tagline.png' alt="Horizontal-Blue-Tagline" height="75px" />
          <p style="font-size: 45px; line-height: 65px; margin-top: 2rem ;margin-bottom: 2.5rem; font-family: 'Poppins', sans-serif; font-weight: bold; color:#265c7e">Frequently asked questions </p>
          <p style="font-size: 32px; line-height: 44px; font-family: 'Poppins', sans-serif; font-weight: bold; color:#265c7e; margin-bottom: 1rem;">What is coaching?</p>
          <p style="font-size: 24px; line-height: 33px; color: #0f4364; margin-bottom: 2rem;">The ICF defines coaching as "partnering with clients in a thought- provoking and creative process that inspires them to maximize their personal and professional potential. The process of coaching often unlocks previously untapped sources of imagination, productivity and leadership."</p>
          <p style="font-size: 32px; line-height: 44px; font-family: 'Poppins', sans-serif; font-weight: bold; color:#265c7e; margin-bottom: 1rem;">What are the confidentiality policies?</p>
          <p style="font-size: 24px; line-height: 33px;  color: #0f4364; margin-bottom: 2rem;">All conversations between coachee and the coach are strictly confidential and therefore any feedback on the experience will come from the coachee only and not from the coaches.</p>
          <p style="font-size: 32px; line-height: 44px; font-family: 'Poppins', sans-serif; font-weight: bold; color:#265c7e; margin-bottom: 1rem;">What is the role of the coach?</p>
          <p style="font-size: 24px; line-height: 33px; color: #0f4364; margin-bottom: 2rem;">The coach acts as a trusted partner, creating a safe and confidential space for the coachee to identify and explore their goals and desired outcomes from coaching, as well as anything which might be holding them back from achieving these. They then facilitate the process with a blend of different coaching tools and approaches as well as a mix of challenge and support.</p>
        </div>
        <div>
          <div style="display: flex; align-items: center; border-bottom: 1px solid #e2f3f4; padding-bottom: 2rem; justify-content: center;">
            <img height="350px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/faq.png" alt="faq" />
          </div>
          <p style="font-size: 32px; line-height: 44px; font-family: 'Poppins', sans-serif; font-weight: bold; color:#265c7e; margin-bottom: 1rem;">What can the coachee work on?</p>
          <p style="font-size: 24px; line-height: 33px; color: #0f4364; margin-bottom: 2rem;">Examples of what focus areas could look like are: applying strengths in different ways; thinking more strategically; improving the quality of relationships; leadership and building high performing teams; personal effectiveness and influencing across the organisation; increasing productivity; increasing confidence and self-belief; leading with purpose and many, many more.</p>
          <p style="font-size: 32px; line-height: 44px; font-family: 'Poppins', sans-serif; font-weight: bold; color:#265c7e; margin-bottom: 1rem;"> How can I get the most out of my coaching experience?</p>
          <p style="font-size: 24px; line-height: 33px; color: #0f4364; margin-bottom: 2rem;">By being: <br />
          <pre style="font-size: 24px; line-height: 33px;  color: #0f4364; margin-bottom: 2rem; font-family: Inter;">Vulnerable      Authentic       Open and Honest     Commmited</pre>
          </p>
        </div>
      </div>
    </div>
    <!-- Page 7 - End -->

    <!-- Page 8 - Start -->
    <style type="text/css"></style>
    <div id="page8-div" style="min-height: 980px;page-break-before: always;">
      <div style="background-color: #e2f3f4;  -webkit-print-color-adjust: exact; height: 20px;"></div>
      <div style="padding: 50px 100px;">
        <div style="position: relative;">
          <p style="font-size: 44px; font-family: 'Poppins', sans-serif;  color:#265c7e; line-height: 51px;">
            <b>My Coaching Place</b> (previously known as The <br />Growing Coaches) <b>has created hundreds of <br />successful coach-coachee connections </b>
          </p>
          <img width="90px" height="90px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/short_logo.png" alt="short_logo" style="position: absolute; right: -42px; top:0" />
        </div>
        <div style="margin-top: 2rem; display: grid; grid-template-columns: 57% 3% 40%;">
          <div>
            <div style="display: flex; justify-content: center; text-align: center; font-size: 326x; line-height: 38px; font-weight: bold; color:#265c7e; background-color: #e2f3f4; -webkit-print-color-adjust: exact; padding: 60px; position: relative;"> "Working with The Growing Coaches was convenient, <br/>challenging & just the push I needed. During the  <br/>coaching I created my personal definition of success  <br/>whilst addressing key questions & challenges on my  <br/>career path, focusing on where my passions lie  <br/>and what motivates me. I can highly recommend  <br/>The Growing Coaches.“ <br />
              <br />
              <div style="position: absolute; bottom:-60px; border-radius: 200px; border: 10px solid #FFF; overflow: hidden;">
                <img width="100px" height="100px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/Katharina Sutch.jpg" alt="Katharina Sutch" />
              </div>
            </div>
            <p style="text-align: center ;font-size: 28px; line-height: 39px; color: #0f4364; margin-top: 4rem; margin-bottom: 2rem;">Kate Sutch, Director – Shopper & Omni-Channel Activation, Lego</p>
          </div>
          <div></div>
          <div>
            <div style="display: grid; grid-template-columns: 23% 23% 23% 23%; column-gap: 2%; row-gap: 2%;">
              <div style="display: flex; justify-content: center; align-items: center;  box-shadow: 0 0 20px rgba(0,0,0,.05); padding: 10px;">
                <img width="auto" height="40px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/product-logos/sas-logo-midnight.jpg" alt="sas-logo-midnight" />
              </div>
              <div style="display: flex; justify-content: center; align-items: center;  box-shadow: 0 0 20px rgba(0,0,0,.05); padding: 10px;">
                <img width="auto" height="70px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/product-logos/HPE_Helion-Logo.svg" alt="HPE_Helion-Logo" />
              </div>
              <div style="display: flex; justify-content: center; align-items: center;  box-shadow: 0 0 20px rgba(0,0,0,.05); padding: 10px;">
                <img width="auto" height="60px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/product-logos/DAZN logo.png" alt="DAZN logo" />
              </div>
              <div style="display: flex; justify-content: center; align-items: center;  box-shadow: 0 0 20px rgba(0,0,0,.05); padding: 10px;">
                <img width="100px" height="auto" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/product-logos/screw.png" alt="screw" />
              </div>
              <div style="display: flex; justify-content: center; align-items: center;  box-shadow: 0 0 20px rgba(0,0,0,.05); padding: 10px;">
                <img width="auto" height="35px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/product-logos/Kingfisher.png" alt="Kingfisher" />
              </div>
              <div style="display: flex; justify-content: center; align-items: center;  box-shadow: 0 0 20px rgba(0,0,0,.05); padding: 10px;">
                <img width="auto" height="40px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/product-logos/City Plumbing.jpg" alt="City Plumbing" />
              </div>
              <div style="display: flex; justify-content: center; align-items: center;  box-shadow: 0 0 20px rgba(0,0,0,.05); padding: 10px;">
                <img width="100px" height="auto" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/product-logos/NHS Kettering.png" alt="NHS Kettering" />
              </div>
              <div style="display: flex; justify-content: center; align-items: center;  box-shadow: 0 0 20px rgba(0,0,0,.05); padding: 10px;">
                <img width="auto" height="50px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/product-logos/Lego Logo.png" alt="Lego Logo" />
              </div>
              <div style="display: flex; justify-content: center; align-items: center;  box-shadow: 0 0 20px rgba(0,0,0,.05); padding: 10px;">
                <img width="auto" height="50px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/product-logos/Wiggle.png" alt="Wiggle" />
              </div>
              <div style="display: flex; justify-content: center; align-items: center;  box-shadow: 0 0 20px rgba(0,0,0,.05); padding: 10px;">
                <img width="auto" height="60px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/product-logos/pets-at-home-vector-logo.svg" alt="pets-at-home-vector-logo" />
              </div>
              <div style="display: flex; justify-content: center; align-items: center;  box-shadow: 0 0 20px rgba(0,0,0,.05); padding: 10px;">
                <img width="auto" height="50px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/product-logos/Greencore-logo.png" alt="Greencore-logo" />
              </div>
              <div style="display: flex; justify-content: center; align-items: center;  box-shadow: 0 0 20px rgba(0,0,0,.05); padding: 10px;">
                <img width="auto" height="50px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/product-logos/Boden Logo.png" alt="Boden Logo" />
              </div>
              <div style="display: flex; justify-content: center; align-items: center;  box-shadow: 0 0 20px rgba(0,0,0,.05); padding: 10px;">
                <img width="120px" height="auto" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/product-logos/top_universities.png" alt="top_universities" />
              </div>
              <div style="display: flex; justify-content: center; align-items: center;  box-shadow: 0 0 20px rgba(0,0,0,.05); padding: 10px;">
                <img width="auto" height="40px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/product-logos/ACEVO logo.png" alt="ACEVO logo" />
              </div>
              <div style="display: flex; justify-content: center; align-items: center;  box-shadow: 0 0 20px rgba(0,0,0,.05); padding: 10px;">
                <img width="auto" height="40px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/product-logos/Salvation Army.png" alt="Salvation Army" />
              </div>
              <div style="display: flex; justify-content: center; align-items: center;  box-shadow: 0 0 20px rgba(0,0,0,.05); padding: 10px;">
                <img width="auto" height="40px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/product-logos/Born Free Logo.png" alt="Born Free Logo" />
              </div>
              <div style="display: flex; justify-content: center; align-items: center;  box-shadow: 0 0 20px rgba(0,0,0,.05); padding: 10px;">
                <img width="auto" height="35px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/product-logos/ENGINE Group logo.png" alt="ENGINE Group logo" />
              </div>
              <div style="display: flex; justify-content: center; align-items: center;  box-shadow: 0 0 20px rgba(0,0,0,.05); padding: 10px;">
                <img width="auto" height="40px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/product-logos/More Life.png" alt="More Life" />
              </div>
              <div style="display: flex; justify-content: center; align-items: center;  box-shadow: 0 0 20px rgba(0,0,0,.05); padding: 10px;">
                <img width="120px" height="auto" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/product-logos/Liberis-Group-logo.png" alt="Liberis-Group-logo" />
              </div>
              <div style="display: flex; justify-content: center; align-items: center;  box-shadow: 0 0 20px rgba(0,0,0,.05); padding: 10px;">
                <img width="auto" height="40px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/product-logos/rhp.png" alt="rhp" />
              </div>
              <div style="display: flex; justify-content: center; align-items: center;  box-shadow: 0 0 20px rgba(0,0,0,.05); padding: 10px;">
                <img width="130px" height="auto" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/product-logos/community_bucks.png" alt="community_bucks" />
              </div>
              <div style="display: flex; justify-content: center; align-items: center;  box-shadow: 0 0 20px rgba(0,0,0,.05); padding: 10px;">
                <img width="120px" height="auto" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/product-logos/European_bank.png" alt="European_bank" />
              </div>
              <div style="display: flex; justify-content: center; align-items: center;  box-shadow: 0 0 20px rgba(0,0,0,.05); padding: 10px;">
                <img width="auto" height="40px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/product-logos/navca.png" alt="navca" />
              </div>
              <div style="display: flex; justify-content: center; align-items: center;  box-shadow: 0 0 20px rgba(0,0,0,.05); padding: 10px;">
                <img width="auto" height="40px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/product-logos/ms_society.png" alt="ms_society" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- Page 8 - End -->

    <!-- Page 9 - Start -->
    <style type="text/css"></style>
    <div id="page9-div" style="min-height: 800px; page-break-before: always; padding: 100px" class="bg-primary">
      <div>
        <div style="position: relative;">
          <img width="90px" height="90px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/short_logo.png" alt="short_logo" style="position: absolute; right: -20px; top:-50px" />
        </div>
        <div style="display: grid; grid-template-columns: 37% 37%; column-gap: 13%;">
          <div>
            <div style="height: 300px; width: 300px; overflow: hidden; border-radius: 100%;">
              <img width="300px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/Paul_profile.jpg" alt="Paul_profile" />
            </div>
            <br />
            <br />
            <p class="montserrat" style="font-size: 37.33px; font-weight: bold; color: #4bb7ba; margin-bottom: 2rem;">Paul Emslie Co-Founder</p>
            <p style="font-size: 24px; color: #FFF; line-height: 32px;">Paul was inspired to found The Growing Coaches (now My Coaching Place) while studying towards a PGDip in Coaching and Behavioural Change at Henley Business School in 2019. The platform launched in April 2020 and facilitated over 650 coach-coachee connections before its transition to My Coaching Place in 2023.   <br />
              <br /><br />Paul has experienced the transformational power of coaching first-hand and works 1-1 with founder/CEO’s, C-Suite and C-Suite-1, as well as supporting various L&D specialist consultancies.
            </p>
          </div>
          <div>
            <div style="height: 300px; width: 300px; overflow: hidden; border-radius: 100%;">
              <img width="300px" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/Claudia.jpg" alt="Claudia" />
            </div>
            <br />
            <br />
            <p class="montserrat" style="font-size: 37.33px; font-weight: bold; color: #4bb7ba; margin-bottom: 2rem;">Claudia Day Co-Founder</p>
            <p style="font-size: 24px; color: #FFF; line-height: 32px;">Claudia is a Henley alumni, having studied to MSc level in Coaching and Behavioural Change. Claudia joined The Growing Coaches in 2022 as Co-Founder and supported The Growing Coaches on its growth to bring My Coaching Place to life.  <br />
              <br /> <br />Claudia is an EMCC accredited coach, is part of the leadership team for technology and innovation in coaching with the Association for Coaching (AC) and focuses her 1-1 practice on Back to Work coaching.
            </p>
          </div>
        </div>
      </div>
    </div>
    <!-- Page 9 - End -->

    <!-- Page 10 - Start -->
    <style type="text/css"></style>
    <div id="page10-div" style="min-height: 880px; page-break-before: always; padding: 60px 100px; background-color: #e2f3f4; -webkit-print-color-adjust: exact;">
      <img src='https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/Horizontal-Blue-Tagline.png' alt="Horizontal-Blue-Tagline" height="75px" />
      <div style="margin-top: 4rem;">
        <div style="display: grid; grid-template-columns: 40% 60%;">
          <div>
            <div style="font-size: 56px; line-height: 65px; margin-bottom: 2rem; font-family: 'Poppins', sans-serif; font-weight: bold; color:#265c7e"> Contact Us </div>
            <p style="font-size: 31px; color: #0f4364; line-height: 44px;">If we can be of any help through the <br />process, please don't hesitate to get <br />in touch with us </p>
          
            <div style="height: 3px; background-color: #4bb7ba; width: 100px; margin-top: 5rem; margin-bottom: 5rem;"></div>
            <p class="montserrat" style=" font-size: 30px; line-height: 41px; color: #0f4364; font-weight: bold; letter-spacing: 0.153em;">WEBSITE</p>
            <p style="font-size: 30px; line-height: 41px;color: #0f4364; margin-bottom: 1rem;">www.mycoachingplace.com</p>
            <p class="montserrat" style="font-size: 30px; line-height: 41px; color: #0f4364; font-weight: bold; letter-spacing: 0.153em;">EMAIL</p>
            <p style="font-size: 30px; line-height: 41px;color: #0f4364; margin-bottom: 1rem;">paul@mycoachingplace.com <br /> claudia@mycoachingplace.com </p>
            <pre class="montserrat" style="font-size: 30px; line-height: 41px; color: #0f4364; font-weight: bold; margin: 0;  letter-spacing: 0.153em;">CONTACT NO</pre>
            <p style="font-size: 30px; line-height: 41px;color: #0f4364; ">+44(0)7971919985<br/> +44(0)7771684290</p>
          </div>
          <div>
              <img width="900px" height="auto" src="https://my-coaching-place-p-photos.s3.eu-north-1.amazonaws.com/welcomekit-images/contact.png" alt="contact" />
          </div>
        </div>
      </div>
    </div>
    <!-- Page 10 - End -->

    </div>
  </body>
</html>`;
