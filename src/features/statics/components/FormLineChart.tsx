import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { motion } from 'framer-motion';
import { cardVariants } from '../../../shared/constants';
import type { ChartForm } from '../../../shared/types/chatForm';

interface FormLineChartProps {
  data: ChartForm[];
}

const resultMap = {
  0: { color: '#ef4444', emoji: '❌', text: 'Derrota' },
  1: { color: '#f97316', emoji: '⚖️', text: 'Empate' },
  3: { color: '#22c55e', emoji: '✅', text: 'Victoria' },
} as const;

export const FormLineChart: React.FC<FormLineChartProps> = ({ data }) => {
  if (data.length === 0) return <p>No hay datos disponibles.</p>;

  // Calcular puntos acumulados
  const dataWithAccumulated = data.map((item, index) => ({
    ...item,
    accumulatedPoints: data.slice(0, index + 1).reduce((sum, match) => sum + match.result, 0),
  }));

  // Calcular estadísticas
  const totalPoints = dataWithAccumulated[dataWithAccumulated.length - 1]?.accumulatedPoints ?? 0;
  const wins = data.filter(d => d.result === 3).length;
  const draws = data.filter(d => d.result === 1).length;
  const losses = data.filter(d => d.result === 0).length;

  // Crear puntos personalizados con colores según resultado
  const CustomDot = (props: any) => {
    const { cx, cy, payload } = props;
    const resultColor = resultMap[payload.result as 0 | 1 | 3]?.color ?? '#22c55e';

    return (
      <circle
        cx={cx}
        cy={cy}
        r={5}
        fill={resultColor}
        stroke={resultColor}
        strokeWidth={2}
        className="drop-shadow-sm"
      />
    );
  };

  return (
    <motion.div
      variants={cardVariants}
      className="bg-white rounded-xl p-6 shadow-lg"
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-gray-800">Tendencia de Puntos Acumulados</h3>
        <div className="text-sm text-gray-600">
          <span className="font-semibold">{totalPoints} pts</span> • {wins}V {draws}E {losses}D
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer>
          <LineChart
            data={dataWithAccumulated}
            margin={{ top: 30, right: 20, left: -10, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="match"
              tick={{ fontSize: 12 }}
              label={{ value: 'Partidos', position: 'insideBottom', offset: -5 }}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fontSize: 12 }}
              label={{ value: 'Puntos', angle: -90, position: 'insideLeft' }}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                borderRadius: 8,
                border: 'none',
                boxShadow: '0 4px 12px rgba(0,0,0,.1)',
              }}
              formatter={(value: number, name: string, props: any) => {
                if (name === 'accumulatedPoints') {
                  const currentMatch = props.payload;
                  const matchResult = resultMap[currentMatch.result as 0 | 1 | 3];
                  return [
                    `${value} puntos acumulados (${matchResult.emoji} ${matchResult.text})`,
                    'Total',
                  ];
                }
                return [value, name];
              }}
              labelFormatter={(label) => `Partido ${label}`}
            />

            {/* Línea con puntos de colores diferenciados según resultado */}
            <Line
              type="monotone"
              dataKey="accumulatedPoints"
              stroke="#9ca3af"
              strokeWidth={2}
              dot={<CustomDot />}
              activeDot={{ r: 8, strokeWidth: 2, fill: '#fff' }}
              connectNulls={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Leyenda de colores */}
      <div className="flex justify-center gap-4 mt-4 text-sm">
        {Object.entries(resultMap).map(([key, value]) => (
          <div key={key} className="flex items-center gap-1">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: value.color }}
            ></div>
            <span>{value.emoji} {value.text}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
