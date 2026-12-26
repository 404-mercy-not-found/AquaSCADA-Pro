import unittest
from engine.process_model import VirtualTank


class TestVirtualTank(unittest.TestCase):

    def test_initial_level(self):
        tank = VirtualTank()
        self.assertEqual(tank.level_percent, 50)

    def test_filling(self):
        tank = VirtualTank()

        for _ in range(10):
            tank.update(2, 1)

        self.assertEqual(tank.volume, 60)

    def test_draining(self):
        tank = VirtualTank()

        for _ in range(10):
            tank.update(1, 3)

        self.assertEqual(tank.volume, 30)

    def test_overflow(self):
        tank = VirtualTank(100, 95)
        result = tank.update(10, 0)

        self.assertEqual(tank.volume, 100)
        self.assertEqual(result["overflow"], 5)

    def test_empty_tank(self):
        tank = VirtualTank(100, 5)
        result = tank.update(0, 10)

        self.assertEqual(tank.volume, 0)
        self.assertEqual(result["shortfall"], 5)

    def test_equilibrium(self):
        tank = VirtualTank()

        for _ in range(100):
            tank.update(2, 2)

        self.assertEqual(tank.volume, 50)


if __name__ == "__main__":
    unittest.main()
