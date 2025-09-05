import * as React from "react";

const IndexPage = () => {
  return (
    <main style={{minHeight:'100svh',display:'grid',placeItems:'center',fontFamily:'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial'}}>
      <div>
        <h1 style={{margin:0, fontSize:'clamp(2rem, 3vw + 1rem, 3rem)'}}>Willow Wellness</h1>
        <p style={{opacity:0.7, maxWidth:560}}>Clean Gatsby starter is live. Replace this with your angled sections and tree background when ready.</p>
      </div>
    </main>
  );
};

export default IndexPage;

export const Head = () => <title>Willow Wellness</title>;
