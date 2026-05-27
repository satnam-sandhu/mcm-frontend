export const WELCOME_KIT_TEMPLATE = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Welcome to Tgc Adam</title>
    <link rel="icon" href="./images/icon.png')} />
    <link rel="stylesheet" href="./style1.css" />
  </head>
  <style>
 @media print {
    .page {
        page-break-after: always;
    }
}
  </style>
  <body style="max-width:800px">
    <div class="wrapper">
      <!-- Page 1 -->
      <div class="main">
        <div class="main_image">
          <img src=${require('../welcomekit/images/front_page.png')} alt="front_page" />
        </div>
        <div class="main_content">
          <div class="main_inner_content">
            <div>
              <img src=${require('../welcomekit/images/icon.png')} alt="logo" />
              <h1 class="heading">The Growing <br />Coaches</h1>
              <p class="main_para">We grow together</p>
            </div>
            <div class="main_bottom_head">
              <h1>Welcome to your <br />coaching journey</h1>
            </div>
          </div>
        </div>
      </div>
      <!-- Page 2 -->
      <div class="page_two">
        <div class="page_two_header">
          <div class="page_two_main_heading">
            <h2>A Message from the founders</h2>
          </div>
          <div class="page_two_header_subhead">
            <div class="page_two_image_head">
              <img src=${require('../welcomekit/images/page2.png')} alt="logo" />
            </div>
            <div class="heads_heading">
              <h1 class="heading_page2">The Growing Coaches</h1>
              <p class="main_para_page2">We grow together</p>
            </div>
          </div>
        </div>
        <div class="page_two_content">
          <p style="padding-bottom: 30px">Hi COACHEE_NAME_1,</p>
          <p style="padding-bottom: 30px">
            We're Paul Emslie and Claudia Day, and we'd like to welcome you to
            this opportunity in support of your personal & professional growth.
            1-1 coaching is an immensely powerful support that provides a safe,
            confidential space where your coach will facilitate you to move
            forward both professionally and personally. We hope you enjoy the
            experience, learn lots, and continue to grow and develop as a valued
            leader in your business.
          </p>

          <p>
            If we can be of any help through the process, please feel free to
            reach out directly to us at
          </p>
          <a href="mailto:paulemslie@thegrowingcoaches.com"
            >paulemslie@thegrowingcoaches.com</a
          >
          <a href="mailto:claudiaday@thegrowingcoaches.com"
            >claudiaday@thegrowingcoaches.com</a
          >
          <p style="margin-top: 30px; margin-bottom: 10px">Kind regards,</p>
          <img src=${require('../welcomekit/images/signs.png')} alt="sign" />
        </div>
      </div>
      <!-- Page 3 -->
      <div class="page_three">
        <header class="page_three_head">
          <div class="page_three_main">
            <div class="page_three_header_data_sub">
              <div class="page_three_image">
                <img src=${require('../welcomekit/images/page3.png')} alt="logo" />
              </div>
              <div>
                <p style="text-align: center; color: #42b4be; font-size: 20px">
                  THE GROWING COACHES
                </p>
                <p style="text-align: center; font-size: 48px">
                  Over 250 coaches on the platform
                </p>
              </div>
            </div>
          </div>
        </header>
        <div class="page_three_products">
          <div class="single_data">
            <div class="single_data_image">
              <img src=${require('../welcomekit/images/icon_1.png')} alt="img1" />
            </div>
            <h1 style="background: #42b4be; color: #fff">
              Top Accredited Programs
            </h1>
            <p class="single_data_para">
              Coaches on our platform train with the top providers, including:
              Henley Business School [ranked #1 & #8 in the world]*, Hult
              Ashridge, Barefoot Coaching, Tavistock Consulting
            </p>
          </div>
          <div class="single_data">
            <div class="single_data_image">
              <img
                src=${require('../welcomekit/images/icon_2.png')}
                alt="img2"
                style="margin-bottom: 8px"
              />
            </div>

            <h1 style="background: #413c5f; color: #fff">
              Diverse Nationalities
            </h1>
            <p class="single_data_para">
              Coaches on the platform come from a broad range of nationalities
              and ethnicities, covering Europe, Asia, Africa, and the Americas
            </p>
          </div>
          <div class="single_data">
            <div class="single_data_image">
              <img 
               src=${require('../welcomekit/images/icon_3.png')}
               alt="img3" />
            </div>

            <h1 style="background: #42b4be; color: #fff">
              Leadership Experience
            </h1>
            <p class="single_data_para">
              The coaches have an average of 20+ years of career experience.
              Mostly private sector and a combination of plc, PE, VC, start-
              ups, with the majority having held (or currently holding) snr
              leadership positions.
            </p>
          </div>
          <div class="single_data">
            <div class="single_data_image">
              <img
               src=${require('../welcomekit/images/icon_4.png')}
              alt="img4" />
            </div>
            <h1
              style="
                background: #413c5f;
                color: #fff;
                font-size: 26px;
                margin-top: -5px;
                padding-bottom: 40px;
              "
            >
              Diverse Industries and Roles
            </h1>
            <p class="single_data_para">
              From CEO to CTO, from head of L&D to CPO, coaches on the platform
              come from a wide variety of industries and roles, many with an
              international focus.
            </p>
          </div>
        </div>
        <div class="page_three_footer">
          <a
            href="https://www.henley.ac.uk/news/2022/ft-executive-education-ranking-2022"
            >https://www.henley.ac.uk/news/2022/ft-executive-education-ranking-2022</a
          >
        </div>
      </div>
      <!-- page 4 -->
      <div class="page_four">
        <div class="page_four_header">
          <p>CREATING CONNECTIONS | INSPIRING CHANGE | CHANGING LIVES</p>

          <div class="page_four_header_sub">
            <div>
              <img 
              src=${require('../welcomekit/images/logo4.png')}
               alt="logo4" />
            </div>
            <p>SIMPLE PROCESS</p>
          </div>
        </div>
        <div class="page_four_content">
          <p>How to register on The Growing Coaches platform</p>
          <div>
            <img src=${require('../welcomekit/images/page4.png')}
             alt="logo" />
          </div>
        </div>
        <div class="page_four_first_content">
          <div class="page_four_first_text">
            <div>
              <img src=${require('../welcomekit/images/four_one.png')} alt="four_one" />
            </div>
            <p style="font-size: 28px">
             To register <a target="_blank", href="COACHEE_REGISTER_URL_3">Click here</a>
            </p>
          </div>
          <div class="page_four_first_text">
            <div>
              <img src=${require('../welcomekit/images/four_two.png')} alt="four_one" />
            </div>
            <p style="color: #42b4be; font-size: 28px">
              Enter your unique Access Code:<br />
              ORGANIZATION_VERTICAL_CODE_2<br />
              Note: Click 'continue' rather than pressing 'enter'
            </p>
          </div>
        </div>
        <div>
          <h1 style="margin-left: 50px; color: #42b4be; margin-top: 30px">
            Tips before going on your coaching journey
          </h1>
          <ul style="margin-left: 50px; margin-top: 30px">
            <li style="font-size: 26px; padding-bottom: 20px">
              Take the time to reflect on your past six months, what has gone
              well in your personal and profesional life and what could have
              been better?
            </li>
            <li style="font-size: 26px; padding-bottom: 20px">
              What would be the most meaningful goals that you could work
              towards? the ones that would make the biggest difference to you
              personally and to those around you?
            </li>
            <li style="font-size: 26px; padding-bottom: 20px">
              Discuss these with your line manager and agree on anything else
              you would like to achieve
            </li>
          </ul>
        </div>
        <div class="page_four_footer">
          <a href="#five">
            <img src=${require('../welcomekit/images/four_three.png')} alt="example" />
          </a>
        </div>
      </div>
      <!-- page 5 -->
      <div id="five" class="page_five">
        <header class="page_three_head">
          <div class="page_three_main">
            <div class="page_three_header_data_sub">
              <div class="page_three_image">
                <img src=${require('../welcomekit/images/page3.png')} alt="logo" />
              </div>
              <div>
                <p style="text-align: center; color: #42b4be; font-size: 20px">
                  THE GROWING COACHES
                </p>
                <p style="text-align: center; font-size: 48px">
                  Some example goals for your coaching
                </p>
              </div>
            </div>
          </div>
        </header>
        <div class="page_five_content">
          <div class="page_five_content_sub">
            <div>Enhance your Leadership Skills</div>
            <div>Building resilience</div>
            <div>Improve your Communication and presentation skills</div>
          </div>
          <div class="page_five_content_sub_one">
            <div>Increase your Confidence</div>
            <div>Overcome any Self-doubt</div>
            <div>Increase your ability to influence</div>
          </div>
          <div class="page_five_content_sub">
            <div>Manage uncertainty</div>
            <div>Forward Planning</div>
            <div>Quicker & more successful role transition</div>
          </div>
        </div>
        <div style="display: flex; justify-content: flex-end">
          <a href="#six">
            <img src=${require('../welcomekit/images/follow.png')} alt="follow" />
          </a>
        </div>
      </div>
      <!-- page 6 -->
      <div id="six" class="page_six">
        <div class="page_four_header">
          <p>CREATING CONNECTIONS | INSPIRING CHANGE | CHANGING LIVES</p>

          <div class="page_four_header_sub">
            <div>
              <img src=${require('../welcomekit/images/logo4.png')} alt="logo4" />
            </div>
            <p>SIMPLE PROCESS</p>
          </div>
        </div>
        <div class="page_six_content">
          <div class="page_six_left">
            <div>
              <div>
                <img src=${require('../welcomekit/images/one.png')} alt="one" />
              </div>
              <div class="page_six_data">
                Build your profile, including what you'd like to focus on and
                achieve through the coaching process
              </div>
            </div>
            <div>
              <div>
                <img src=${require('../welcomekit/images/two.png')} alt="one" />
              </div>
              <div class="page_six_data">
                Press 'find me a coach' and you'll be presented with a selection
                of potential coaches matched to your profile for you to
                review/select
              </div>
            </div>
            <div>
              <div>
                <img src=${require('../welcomekit/images/three.png')} alt="one" />
              </div>
              <div class="page_six_data">
                Skip through the potential coaches 1 by 1 (you'll come back to
                the first coach), decide who you would like to work with and
                send them a connection request
              </div>
            </div>
            <div>
              <div>
                <img src=${require('../welcomekit/images/four.png')} alt="one" />
              </div>
              <div class="page_six_data">
                When you are happy with your coach, get started with SESSIONS_COUNT_4 x SESSION_PACKAGE_MINUTES_5
                minute sessions
              </div>
            </div>
            <div>
              <div>
                <img src=${require('../welcomekit/images/five.png')} alt="one" />
              </div>
              <div class="page_six_data">
                If you provide contact details for your ‘sponsor’ (if you have
                one) then the coach can facilitate their involvement
              </div>
            </div>
          </div>
          <div class="page_six_right">
            <div>
              <div>
                <img src=${require('../welcomekit/images/four_two.png')} alt="one" />
              </div>
              <div class="page_six_data">
                Be as open and honest as possible about where you are and where
                you would
              </div>
            </div>
            <div>
              <div>
                <img src=${require('../welcomekit/images/four_two.png')} alt="one" />
              </div>
              <div class="page_six_data">
                If you don't press "find me a coach" you might receive a
                connection request
              </div>
            </div>
            <div>
              <div>
                <img src=${require('../welcomekit/images/four_two.png')} alt="one" />
              </div>
              <div class="page_six_data">
                Once they accept this request, arrange a chemistry call to get
                to know each and gauge if you both feel you'd like to work
                together.
              </div>
            </div>
            <div>
              <div>
                <img src=${require('../welcomekit/images/four_two.png')} alt="one" />
              </div>
              <div class="page_six_data">
                Sessions take place at agreed intervals, usually monthly, but
                can be varied and have a duration of SESSION_PACKAGE_MINUTES_5 minutes. If you have up
                to CONDITIONAL_SESSIONS_6 coaching sessions and feel that it’s just not working for
                you, just send us an email and we’ll break the connection so you
                can select an alternative coach and start a new set of SESSIONS_COUNT_4
                sessions.
              </div>
            </div>
            <div>
              <div>
                <img src=${require('../welcomekit/images/four_two.png')} alt="one" />
              </div>
              <div class="page_six_data">
                There are three options for involvement: at the start, a
                check-in with the coach after the third session and again after
                the 6th session.
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- page 7 -->
      <div class="page-07">
        <div class="page-09-header">
          <span>T H E G R O W I N G C O A C H E S</span>
        </div>
        <div class="header"><span>Frequently asked questions</span></div>
        <div class="page-07-wrapper">
          <div>
            <div class="page_seven_head">What is coaching?</div>
            <p class="page_seven_para">
              The ICF defines coaching as "a partnering with clients in a
              thought-provoking and creative process that inspires them to
              maximize their personal and professional potential. The process of
              coaching often unlocks previously untapped sources of imagination,
              productivity and leadership."
            </p>
            <div class="page_seven_head">
              What are the confidentiality policies?
            </div>
            <p class="page_seven_para">
              All conversations between coachee and the coach are strictly
              confidential and therefore any feedback on the experience will
              come from the coachee only and not from the coaches.
            </p>
            <div class="page_seven_head">What is the role of the coach?</div>
            <p class="page_seven_para">
              The coach acts as a trusted partner, creating a safe and
              confidential space for the coachee to identify and explore their
              goals and desired outcomes from coaching, as well as anything
              which might be holding them back from achieving these. They then
              facilitate the process with a blend of different coaching tools
              and approaches as well as a mix of challenge and support.
            </p>
          </div>
          <div>
            <div class="page_seven_head">What can the coachee work on?</div>
            <p class="page_seven_para">
              Examples of what focus areas could look like are: applying
              strengths in different ways; thinking more strategically;
              improving the quality of relationships; leadership and building
              high performing teams; personal effectiveness and influencing
              across the organisation; increasing productivity; increasing
              confidence and self-belief; leading with purpose and many, many
              more.
            </p>
            <div class="page_seven_head">
              How can I get the most out of my coaching experience?
            </div>
            <p style="margin-bottom: 20px">By being:</p>
            <ul class="page_seven_para">
              <li>vulnerable</li>
              <li>authentic</li>
              <li>open & honest</li>
              <li>ommitted</li>
            </ul>
          </div>
        </div>
      </div>
      <!-- page 8 -->
      <div class="page-08">
        <div class="page-09-header">
          <span>T H E G R O W I N G C O A C H E S</span>
          <img src=${require('../welcomekit/images/blue-black.png')} />
        </div>
        <span style="font-size: 40px">Over 400 connections created</span>
        <div class="page-08-wrapper">
          <div>
            <p style="font-size: 18pxs">
              "Working with The Growing Coaches was convenient, challenging &
              just the push I needed. During the coaching I created my personal
              definition of success whilst addressing key questions & challenges
              on my career path, focusing on where my passions lie and what
              motivates me. I can highly recommend The Growing Coaches.“
            </p>
            <div>
              K A T E S U T C H , D I R E C T O R – S H O P P E R & O M N I - C
              H A N N E L A C T I V A T I O N , L E G O
            </div>
            <img src=${require('../welcomekit/images/lego2.png')} />
          </div>
          <div>
            <img src=${require('../welcomekit/images/page-8-icons.png')} />
          </div>
        </div>
      </div>
      <!-- page 9 -->
      <div class="page-09">
        <div class="page-09-header">
          <span>T H E G R O W I N G C O A C H E S</span>
          <img src=${require('../welcomekit/images/blue-black.png')} />
        </div>
        <div class="page-09-wrapper">
          <div>
            <img src=${require('../welcomekit/images/paul.png')} />
            <span>Paul Emslie Co-Founder</span>
            <p>
              Paul was inspired to found The Growing Coaches while studying
              towards a PGDip in Coaching and Behavioural Change at Henley
              Business School in 2019. The platform launched in April 2020 and
              has facilitated over 400 coach-coachee connections since.
            </p>
            <p style="margin-top: 10px">
              Paul is a passionate believer in the transformational power of
              coaching and works 1-1 with private clients at the exec and exec-
              1 levels.
            </p>
          </div>
          <div>
            <img src=${require('../welcomekit/images/claudia.png')} />
            <span>Claudia Day Co-Founder</span>
            <p>
              Claudia is a Henley alumni, having studied to MSc level in
              Coaching and Behavioural Change. Claudia joined The Growing
              Coaches in 2022 as Co-Founder.
            </p>
            <p style="margin-top: 10px">
              Claudia is an EMCC accredited coach, is part of the leadership
              team for technology and innovation in coaching with the
              Association for Coaching (AC) and focuses her 1-1 practice on Back
              to Work coaching,.
            </p>
          </div>
        </div>
      </div>
      <!-- page 10 -->
      <div class="page-10">
        <img src=${require('../welcomekit/images/footer-img.png')} alt="" />
        <div class="page-10-wrapper">
          <div class="page-10-left">
            <span>T H E G R O W I N G C O A C H E S</span>
            <h3>Contact us</h3>
            <span style="align-items: center"
              >If we can be of any help through the process, please don't
              hesitate <br />to get in touch with us</span
            >
          </div>
          <div class="page-10-right">
            <span class="page-10-head">W E B S I T E</span>
            <a href="www.thegrowingcoaches.com">www.thegrowingcoaches.com</a>
            <span class="page-10-head">E M A I L</span>
            <a href="paulemslie@thegrowingcoaches.com"
              >paulemslie@thegrowingcoaches.com
            </a>
            <a href="claudiaday@thegrowingcoaches.com"
              >claudiaday@thegrowingcoaches.com</a
            >
            <span class="page-10-head">C O N T A C T N O </span>
            07971919985
          </div>
        </div>
      </div>
    </div>
  </body>
</html>
`;
