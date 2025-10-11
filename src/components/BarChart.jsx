import React from 'react';
import { Bar, ComposedChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';



export default function BarChart ({ratings})  {

    const sortedBar = ratings.toSorted((a, b) =>{
        return parseInt(b.name) - parseInt(a.name);
    });

    return (
        <div>
            <section className="border-b-2 border-gray-400 pb-5">
      <h4 className="heading-4 mb-4">Ratings</h4>

      <div className="h-[18.75rem] md:h-[25rem] lg:h-[31.25rem]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            layout="vertical"
            data={sortedBar}
            barGap={1}
            barCategoryGap={1}
            margin={{ top: 50, right: 35, left: 0, bottom: 5 }}
            >
            <XAxis
               type="number"
              tick={{ fontSize: "0.75rem" }}
               axisLine={false}
              tickLine={false}
            />
            <YAxis
              dataKey="name"
              type="category"
              width={50}
              tick={{
                fontSize: "0.9rem",
                fontWeight: 500,
                dy: 0,
              }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip />
            <Bar
              dataKey="count"
              
               fill="#FF8811"
              barSize={40}

             radius={[0, 3, 3, 0]}
            />
          </ComposedChart>

        </ResponsiveContainer>
      </div>

    </section>
        </div>
    );
};

// export default BarChart;