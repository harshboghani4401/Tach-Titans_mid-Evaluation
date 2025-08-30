import React, { useEffect, useRef } from "react";
import * as d3 from "d3";

const Visualization = ({ sites }) => {
  const svgRef = useRef();

  useEffect(() => {
    if (!sites || sites.length === 0) return;
    const scores = sites.map((s) => ({ id: s.properties.id, score: s.properties.score }));

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const width = 500, height = 300;
    svg.attr("width", width).attr("height", height);

    const x = d3.scaleBand().domain(scores.map(d => d.id)).range([0, width]).padding(0.2);
    const y = d3.scaleLinear().domain([0, 1]).range([height, 0]);

    svg.selectAll(".bar")
      .data(scores)
      .enter()
      .append("rect")
      .attr("x", d => x(d.id))
      .attr("y", d => y(d.score))
      .attr("width", x.bandwidth())
      .attr("height", d => height - y(d.score))
      .attr("fill", "#4ade80");

    svg.append("g").attr("transform", `translate(0,${height})`).call(d3.axisBottom(x));
    svg.append("g").call(d3.axisLeft(y));
  }, [sites]);

  return <svg ref={svgRef}></svg>;
};

export default Visualization;
