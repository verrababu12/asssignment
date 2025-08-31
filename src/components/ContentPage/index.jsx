import "./index.css";
import { FaDollarSign } from "react-icons/fa6";

const ContentPage = () => (
  <>
    {/* upperpart */}
    <div className="upper-part">
      <div>
        <div className="background-image">
          <img
            src="https://res.cloudinary.com/daehuqvdc/image/upload/v1756549066/manuka-honey-nz-umf24-125g-708601.png_npmcrn.png"
            alt="bottle"
          />
        </div>
        <div className="upper-part-images">
          <img
            src="https://res.cloudinary.com/daehuqvdc/image/upload/v1756551048/Item_Link_xjh1ok.png"
            alt="bottle"
          />
          <img
            src="https://res.cloudinary.com/daehuqvdc/image/upload/v1756551059/Item_Link_q85cxt.png"
            alt="bottle"
          />
          <img
            src="https://res.cloudinary.com/daehuqvdc/image/upload/v1756551068/Item_Link_h13jkr.png"
            alt="bottle"
          />
          <img
            src="https://res.cloudinary.com/daehuqvdc/image/upload/v1756551078/Item_Link_aiewd5.png"
            alt="bottle"
          />
          <img
            src="https://res.cloudinary.com/daehuqvdc/image/upload/v1756551090/Item_Link_ej96cz.png"
            alt="bottle"
          />
          <img
            src="https://res.cloudinary.com/daehuqvdc/image/upload/v1756551114/Item_Link_yxuc4p.png"
            alt="bottle"
          />
          <img
            src="https://res.cloudinary.com/daehuqvdc/image/upload/v1756551125/Item_Link_jloemk.png"
            alt="bottle"
          />
        </div>
      </div>

      <div>
        <div className="monica-part">
          <div className="monica-sub-part">
            <h1 className="">Manuka Honey</h1>
            <h2>UMF™ 24+</h2>
            <h2>MGO 1122+</h2>
            <p className="description">
              This pure UMF™ 24+ Manuka Honey is powerfully active, sourced from
              wild and rugged locations around Aotearoa New Zealand and great
              for almost all uses. It has a full, delicious flavour and your
              body will love you for it.
            </p>
          </div>
          <div className="images-container">
            <img
              src="https://res.cloudinary.com/daehuqvdc/image/upload/v1756551579/091bee2154df16d16ed70217774440bf225f2900_v2umjm.png"
              alt="bottele"
              className="bottles"
            />
            <img
              src="https://res.cloudinary.com/daehuqvdc/image/upload/v1756551579/783e7711502694fd9e1b70bbd66f02804411f849_onn0m1.png"
              alt="bottles"
              className="bottles"
            />
            <img
              src="https://res.cloudinary.com/daehuqvdc/image/upload/v1756551582/b70a6f585ec0a964285e98003337d6ec3752867c_ly3cj0.png"
              alt="bottles"
              className="bottles"
            />
            <img
              src="https://res.cloudinary.com/daehuqvdc/image/upload/v1756551579/8c97517d9ebbd3a76cb0f638e2c795fd65e3a277_cuchdy.png"
              alt="bottles"
              className="bottles"
            />
            <img
              src="https://res.cloudinary.com/daehuqvdc/image/upload/v1756551578/2c2fd2a45d55be2cd951d8759843038f01211cd5_hmkclj.png"
              alt="bottles"
              className="bottles"
            />
            <img
              src="https://res.cloudinary.com/daehuqvdc/image/upload/v1756551580/4988d44823061da38da9b65e1479dcdbc959917d_zp9dc9.png"
              alt="bottles"
              className="bottles"
            />
          </div>
        </div>

        {/* middlepart    */}
        <div>
          <h3>SIZE (SELECT ONE)</h3>
          <p>Variant 125 g | 4.4oz</p>
          <div className="lower-bottle-images">
            <img
              src="https://res.cloudinary.com/daehuqvdc/image/upload/v1756551580/200507dc6ca527981f47be16abbf956084e04dbd_bggacz.png"
              alt="ok"
              className="like-small-images"
            />
            <img
              src="https://res.cloudinary.com/daehuqvdc/image/upload/v1756551580/200507dc6ca527981f47be16abbf956084e04dbd_bggacz.png"
              alt="ok"
              className="like-small-images"
            />
            <img
              src="https://res.cloudinary.com/daehuqvdc/image/upload/v1756551582/d07b7562a11ef9ede254e5ffddc9a19e57a99608_dcapiv.png"
              alt="ok"
              className="like-small-images"
            />
            <img
              src="https://res.cloudinary.com/daehuqvdc/image/upload/v1756551579/7de1f09601655c832d5893519fdcced0e555d0c4_z3rlzg.png"
              alt="ok"
              className="like-small-images"
            />
            <img
              src="https://res.cloudinary.com/daehuqvdc/image/upload/v1756551579/58c66a54fbac705a9aec08ed66696b0281f25e4a_ejt7vu.png"
              alt="ok"
              className="like-small-images"
            />
            <img
              src="https://res.cloudinary.com/daehuqvdc/image/upload/v1756551579/9e1262aea547565b6267d2ade6938b34433af5bb_vjwsii.png"
              alt="ok"
              className="like-small-images"
            />
          </div>
        </div>

        {/* paymentsection */}
        <div>
          <p>PAYMENT OPTIONS (SELECT ONE)</p>
          <div>
            <button>One-time purchase</button>
            <button>Subscribe&Save $44.70 USD</button>
          </div>
          <p>What is a Subscription?</p>
        </div>

        {/* Quantity sction*/}
        <div>
          <p>SELECT QUANTITY</p>
          <div>
            <button>1</button>
            <button>ADD TO CART</button>
          </div>
        </div>

        {/* Beauty Bundle Section */}
        <div>
          <h1>Beauty Bundle</h1>
          <div className="bundle-background">
            <div>
              <img
                src="https://res.cloudinary.com/daehuqvdc/image/upload/v1756551581/327394c3fd8ec3ec3d902b06fa874c76353a27e5_kpf2xd.png"
                alt="beauty"
                className="bundle-images"
              />
              <h2>UMF 20+</h2>
            </div>
            <div>
              <img
                src="https://res.cloudinary.com/daehuqvdc/image/upload/v1756551581/066620652678ace2a8b18d99958799a6750696c0_fup461.png"
                alt="beauty"
                className="bundle-images"
              />
              <h2>UMF 24+</h2>
            </div>
            <div>
              <img
                src="https://res.cloudinary.com/daehuqvdc/image/upload/v1756551581/999979079a923079d63d37a1077ca3eeb88fd930_ulnbcj.png"
                alt="beauty"
                className="bundle-images"
              />
              <h2>Wooden Spoon</h2>
            </div>
            <p>$478.75 USD</p>
            <h2>$430.88 USD</h2>
            <h3>Save 10%</h3>
            <button>ADD BUNDLE TO CART</button>
          </div>
        </div>

        <div className="product-info">
          {/* Colourclub Rewards */}
          <div className="rewards">
            <img
              src="https://res.cloudinary.com/daehuqvdc/image/upload/v1756551581/a4ae2eaca1629c3adae1c7714b22764214572002_herena.png"
              alt="Colourclub Logo"
              className="logo"
            />
            <span className="reward-text">Colourclub members earn up to</span>
            <span className="reward-points">56</span>
            <span className="reward-text">
              reward points when buy this item.
            </span>
            <a href="/signup" className="signup-link">
              Sign up or log in
            </a>
          </div>

          {/* Delivery Info */}
          <div className="delivery">
            <p className="delivery-title">Delivery</p>
            <p className="delivery-text">FREE DELIVERY ON ORDERS OVER $30</p>
            <p className="delivery-date">
              ESTIMATED DELIVERY DATE: Jun 9 - Jun 13
            </p>
          </div>

          {/* Afterpay Info */}
          <div className="afterpay">
            <p className="afterpay-title">After Pay</p>
            <div className="afterpay-details">
              <span>
                or 4 interest-free payments of{" "}
                <FaDollarSign className="dollar" />
                13.97 with
              </span>
              <img
                src="/images/afterpay-logo.png"
                alt="Afterpay"
                className="afterpay-logo"
              />
            </div>
          </div>

          {/* UMF Scale */}
          <div className="umf-scale">
            <p className="section-title">UMF™ scale</p>
            <div className="umf-options">
              {["10+", "15+", "20+", "24+", "26+", "28+", "30+"].map(
                (level) => (
                  <button
                    key={level}
                    className={`umf-button ${level === "24+" ? "active" : ""}`}
                  >
                    UMF™ {level}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Taste Profile */}
          <div className="taste-profile">
            <p className="section-title">Taste Profile</p>
            <div className="taste-options">
              <span className="clean-intense">Clean & Intense</span>
              <span className="bold-intense">Bold & Intense</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </>
);

export default ContentPage;
