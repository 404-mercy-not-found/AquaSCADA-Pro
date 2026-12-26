from engine.process_model import VirtualTank


class ReservoirSystem:

    def __init__(self):
        self.tanks = [
            VirtualTank(100, 70),
            VirtualTank(100, 45),
            VirtualTank(100, 60)
        ]

    def transfer(self, source, destination, amount):
        if amount < 0:
            raise ValueError("Invalid transfer amount")

        if source == destination:
            return 0

        a = self.tanks[source]
        b = self.tanks[destination]

        moved = min(
            amount,
            a.volume,
            b.capacity - b.volume
        )

        a.volume -= moved
        b.volume += moved

        return moved

    def snapshot(self):
        return {
            "tank_a": self.tanks[0].volume,
            "tank_b": self.tanks[1].volume,
            "tank_c": self.tanks[2].volume,
            "total": sum(t.volume for t in self.tanks)
        }
