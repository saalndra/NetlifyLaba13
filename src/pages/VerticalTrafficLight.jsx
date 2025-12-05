import React from 'react';
import TrafficLights from '../components/TrafficLights';
import StatsBar from '../components/StatsBar';

function VerticalTrafficLight() {
  return (
    <div className="flex flex-col items-center gap-8">
      <h2 className="text-3xl font-bold">Вертикальний світлофор</h2>
      <TrafficLights direction="vertical" />
      <StatsBar direction="vertical" />
    </div>
  );
}

export default VerticalTrafficLight;