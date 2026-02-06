const CShape = ({ color = "black" }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 300 300"
      style={{ width: "100%", height: "100%" }}
      preserveAspectRatio="xMidYMid meet"
    >
      <path
        fill={color}
        d="M300.32-.22v300H.32V-.22h130V33.47a118,118,0,1,0,40,0V-.22Z"
        transform="translate(-0.32 0.22)"
      />
    </svg>
  );
};

const IShape = ({ color = "black" }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 300 300"
      style={{ width: "100%", height: "100%" }}
      preserveAspectRatio="xMidYMid meet"
    >
      <g fill={color}>
        <rect width="130" height="300" />
        <rect x="170" width="130" height="300" />
      </g>
    </svg>
  );
};

const JShape = ({ color = "black" }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 300 300"
      style={{ width: "100%", height: "100%" }}
      preserveAspectRatio="xMidYMid meet"
    >
      <g fill={color}>
        <path d="M.32-.22h130a170,170,0,0,0,170,170v130H.32Z" transform="translate(-0.32 0.22)" />
        <path d="M170.32-.22h130v130A130,130,0,0,1,170.32-.22Z" transform="translate(-0.32 0.22)" />
      </g>
    </svg>
  );
};

const VShape = ({ color = "black" }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 300 300"
      style={{ width: "100%", height: "100%" }}
      preserveAspectRatio="xMidYMid meet"
    >
      <g fill={color}>
        <path d="M.32,299.78v-130a170,170,0,0,0,150-89.94,170,170,0,0,0,150,89.94v130Z" transform="translate(-0.32 0.22)" />
        <path d="M170.32-.22h130v130A130,130,0,0,1,170.32-.22Z" transform="translate(-0.32 0.22)" />
        <path d="M.32,129.78V-.22h130A130,130,0,0,1,.32,129.78Z" transform="translate(-0.32 0.22)" />
      </g>
    </svg>
  );
};

export {
  CShape,
  IShape,
  VShape,
  JShape
}