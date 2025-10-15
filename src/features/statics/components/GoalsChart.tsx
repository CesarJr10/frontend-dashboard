import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';
import { motion } from 'framer-motion';
import { cardVariants } from '../../../shared/constants';
import type { ChartGoal } from '../../../shared/types/chartStats';

interface Props { data: ChartGoal[] }

const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4', '#8b5cf6', '#ec4899'];

export const GoalsChart: React.FC<Props> = ({ data }) => {
  // Ordenar datos por número de goles (descendente)
  const sortedData = [...data].sort((a, b) => b.goals - a.goals);

  if (sortedData.length === 0) {
    return (
      <motion.div
        variants={cardVariants}
        className="bg-white rounded-xl p-6 shadow-lg flex items-center justify-center h-80"
      >
        <p className="text-gray-500 text-lg">No hay datos de goleadores disponibles.</p>
      </motion.div>
    );
  }

  // Calcular estadísticas
  const totalGoals = sortedData.reduce((sum, player) => sum + player.goals, 0);
  const totalAssists = sortedData.reduce((sum, player) => sum + player.assists, 0);
  const topScorer = sortedData[0];

  return (
    <motion.div
      variants={cardVariants}
      className="bg-white rounded-xl p-6 shadow-lg overflow-hidden"
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-gray-800">Máximos Goleadores</h3>
        <div className="text-sm text-gray-600">
          <span className="font-semibold">{totalGoals}</span> goles • <span className="font-semibold">{totalAssists}</span> asistencias
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer>
          <BarChart
            data={sortedData}
            margin={{ top: 20, right: 10, left: 0, bottom: 5 }}
            barCategoryGap="20%"
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 12 }}
              angle={-45}
              textAnchor="end"
              height={60}
              interval={0}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fontSize: 12 }}
              label={{ value: 'Goles', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip
              cursor={{ fill: 'rgba(0,0,0,.05)' }}
              contentStyle={{
                backgroundColor: '#fff',
                borderRadius: 8,
                border: 'none',
                boxShadow: '0 4px 12px rgba(0,0,0,.1)'
              }}
              labelStyle={{ fontWeight: 'bold' }}
              formatter={(value: number, name: string, props: any) => {
                if (name === 'goals') {
                  const player = props.payload;
                  return [
                    `${value} goles, ${player.assists} asistencias`,
                    `${player.name}`,
                  ];
                }
                return [value, name];
              }}
            />

            <Bar
              dataKey="goals"
              radius={[4, 4, 0, 0]}
              className="transition-all duration-300 ease-out"
              style={{ filter: 'drop-shadow(0 1px 1px rgba(0,0,0,.05))' }}
            >
              <LabelList
                dataKey="goals"
                position="top"
                style={{ fill: '#374151', fontSize: 14, fontWeight: 600 }}
              />
              {sortedData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {topScorer && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-gray-700">Máximo goleador:</span>
            <span className="font-bold ">
              {topScorer.name} ({topScorer.goals} goles)
            </span>
          </div>
        </div>
      )}
    </motion.div>
  );
};
