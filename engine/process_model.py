from dataclasses import dataclass

@dataclass
class VirtualTank:
    capacity: float = 100.0
    volume: float = 50.0

    @property
    def level_percent(self):
        return round(
            self.volume / self.capacity * 100, 2
        )

    def update(self, inflow, outflow, dt=1.0):
        previous = self.volume
        requested = previous + (inflow - outflow) * dt

        self.volume = max(
            0.0, min(self.capacity, requested)
        )

        return {
            "level_percent": self.level_percent,
            "volume": round(self.volume, 2),
            "overflow": round(
                max(0, requested - self.capacity), 2
            ),
            "shortfall": round(
                max(0, -requested), 2
            )
        }
