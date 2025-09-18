import React from "react";

function Footer() {
  return (
    <>
      <div className="item-center justify-center">
        <hr className=" border-black" />
        <h1 className="text-center py-3 text-sm">
          © {new Date().getFullYear()} Word2PDF Converter. All rights reserved.
        </h1>
      </div>
    </>
  );
}

export default Footer;