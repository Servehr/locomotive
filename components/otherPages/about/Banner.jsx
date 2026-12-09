import React from "react";

export default function Banner() {
  return (
    <section className=""
      style={{ marginTop: '0px', backgroundColor: 'white' }}
    >
      <div 
        className="container shadow-sm-none shadow border-sm-0 border-sm-2 shadow-md-2 border-md-2"
      >

        <div 
          className="row"
        >
          <div 
            className="col-lg-12" 
            style={{ paddingTop: '100px' }}
          >
            <div 
              className="content relative z-2"
              style={{ padding: '118px 0px 0px 0px' }}
            >
              <div 
                className="heading mt-5"
              >
                {/* <p className="lh-sm mb-4" style={{ fontSize: '20px' }}>
                  Autohub Africa is a Nigerian company poised to revolutionize the automobile industry through a turn-key automobile services, ranging from land-vehicles to aviation, maritime, AI and space exploration. 
                </p>
                <p className="lh-sm mb-4 mt-4" style={{ fontSize: '20px' }}>
                  We are building an inter-business community for maximum utilization of automotive products.
                </p>                 */}

                {/* <h1 className="text-color-1">
                  Buying and selling cars <br />
                  has never been easier!
                </h1> */}
                {/* <p className="text-color-1 fs-18 fw-4 lh-22 font">
                  Leading online car buying and selling platform. helps users
                  buy <br />
                  cars that are right for them
                </p> */}
                {/* <a href="#" className="sc-button btn-svg">
                  <span>Search for your favorite car</span>
                  <i className="icon-autodeal-next" />
                </a> */}
              </div>

            </div>
          </div>
        </div>

        
        <div 
          className="row px-2 px-md-5"
          style={{ marginBottom: '200px' }}
        >
          <div 
            className="col-lg-12"
          >
            <p className="lh-base mb-4" style={{ fontSize: '20px' }}>
               Autohub Africa is a Nigerian company poised to revolutionize the automobile industry through a turn-key automobile services, ranging from land-vehicles to aviation, maritime, AI and space exploration. 
            </p>
            <p className="lh-base mb-4 mt-4" style={{ fontSize: '20px' }}>
               We are building an inter-business community for maximum utilization of automotive products.
            </p>
          </div>
          
          <div className="p-5" style={{ height: '100px' }}></div>

        </div>        

      </div>

    </section>
  );
}
