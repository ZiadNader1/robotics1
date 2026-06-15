const LECTURES_DATA = {
  "2": {
    "id": "2",
    "titleEn": "Lecture 2: Robotic System Components",
    "titleAr": "المحاضرة 2: مكونات الأنظمة الروبوتية",
    "descEn": "Covers the fundamental elements of robot systems: sensors (accelerometers, vision, force, proximity, IR, ultrasound, tilt), actuators (DC, stepper, servo, pneumatic, hydraulic), controllers, joint structures, and end effectors.",
    "descAr": "تغطي المكونات الأساسية للروبوتات: الحساسات (التسارع، الرؤية، القوة، التقارب، تحت الحمراء، فوق الصوتية، والميل)، المشغلات (DC، السيرفو، الخطوي، الهوائي، والهيدروليكي)، المتحكمات، وهياكل المفاصل وحركات المعصم والنهايات الطرفية.",
    "questions": [
      {
        "id": 1,
        "question": "A robotic system is mainly composed of:",
        "options": {
          "A": "Camera, GPS, and Screen",
          "B": "Sensors, Actuators, and Controller",
          "C": "CPU, Memory, and Keyboard",
          "D": "Motors, Wheels, and Battery"
        },
        "answer": "B",
        "explanation": "A robot is fundamentally composed of sensors (to perceive the environment), actuators (to act and move within the environment), and a controller (to process sensor data and command the actuators)."
      },
      {
        "id": 2,
        "question": "The purpose of sensors in a robot is to:",
        "options": {
          "A": "Perceive the environment",
          "B": "Supply electrical power",
          "C": "Generate motion",
          "D": "Store program data"
        },
        "answer": "A",
        "explanation": "Sensors allow a robot to gather physical information about its surroundings and internal state, enabling perception."
      },
      {
        "id": 3,
        "question": "Which of the following is a sensor?",
        "options": {
          "A": "Pneumatic Cylinder",
          "B": "Hydraulic Motor",
          "C": "Servo Motor",
          "D": "Accelerometer"
        },
        "answer": "D",
        "explanation": "An accelerometer is a sensing device that measures acceleration. Servo motors, pneumatic cylinders, and hydraulic motors are actuators."
      },
      {
        "id": 4,
        "question": "Which sensor is commonly used to measure acceleration?",
        "options": {
          "A": "Vision Sensor",
          "B": "Tilt Sensor",
          "C": "Force Sensor",
          "D": "Accelerometer"
        },
        "answer": "D",
        "explanation": "Accelerometers specifically measure linear acceleration forces along one or more axes."
      },
      {
        "id": 5,
        "question": "Which sensor provides image information?",
        "options": {
          "A": "Proximity Sensor",
          "B": "Force Sensor",
          "C": "Vision Sensor",
          "D": "Ultrasonic Sensor"
        },
        "answer": "C",
        "explanation": "Vision sensors (cameras) capture visual data, providing 2D or 3D images of the environment."
      },
      {
        "id": 6,
        "question": "A force sensor is mainly used to measure:",
        "options": {
          "A": "Applied force",
          "B": "Voltage level",
          "C": "Distance traveled",
          "D": "Temperature"
        },
        "answer": "A",
        "explanation": "Force sensors detect physical resistance, contact force, or torque applied to the robot parts."
      },
      {
        "id": 7,
        "question": "Which sensor is commonly used to detect nearby objects?",
        "options": {
          "A": "Proximity Sensor",
          "B": "Vision Sensor",
          "C": "Gyroscope",
          "D": "Accelerometer"
        },
        "answer": "A",
        "explanation": "Proximity sensors detect the presence of nearby objects within a short range without physical contact."
      },
      {
        "id": 8,
        "question": "Which sensor uses infrared radiation?",
        "options": {
          "A": "Infrared Sensor",
          "B": "Tilt Sensor",
          "C": "Force Sensor",
          "D": "Accelerometer"
        },
        "answer": "A",
        "explanation": "Infrared (IR) sensors emit and/or detect infrared light to measure distance, track obstacles, or read signals."
      },
      {
        "id": 9,
        "question": "Which sensor commonly uses sound waves?",
        "options": {
          "A": "Infrared Sensor",
          "B": "Ultrasonic Sensor",
          "C": "Force Sensor",
          "D": "Vision Sensor"
        },
        "answer": "B",
        "explanation": "Ultrasonic sensors emit high-frequency sound waves and measure the echo return time to calculate distance."
      },
      {
        "id": 10,
        "question": "A tilt sensor is mainly used to detect:",
        "options": {
          "A": "Sound level",
          "B": "Light intensity",
          "C": "Inclination angle",
          "D": "Pressure change"
        },
        "answer": "C",
        "explanation": "Tilt sensors determine the orientation or angular deviation (tilt) of the robot relative to gravity."
      },
      {
        "id": 11,
        "question": "Which of the following is an actuator?",
        "options": {
          "A": "DC Motor",
          "B": "Accelerometer",
          "C": "Compass",
          "D": "Camera"
        },
        "answer": "A",
        "explanation": "A DC motor converts electrical energy into mechanical rotation, making it an actuator. Accelerometers, cameras, and compasses are sensors."
      },
      {
        "id": 12,
        "question": "Which actuator uses compressed air?",
        "options": {
          "A": "Pneumatic Motor",
          "B": "DC Motor",
          "C": "Servo Motor",
          "D": "Stepper Motor"
        },
        "answer": "A",
        "explanation": "Pneumatic actuators/motors use the pressure of compressed air to generate linear or rotational motion."
      },
      {
        "id": 13,
        "question": "Which actuator uses fluid pressure?",
        "options": {
          "A": "Stepper Motor",
          "B": "Ultrasonic Sensor",
          "C": "Hydraulic Motor",
          "D": "Servo Motor"
        },
        "answer": "C",
        "explanation": "Hydraulic actuators/motors utilize pressurized liquid (usually oil) to exert high forces and generate motion."
      },
      {
        "id": 14,
        "question": "Which actuator is widely used in robotics for continuous rotation?",
        "options": {
          "A": "Tilt Sensor",
          "B": "Vision Sensor",
          "C": "DC Motor",
          "D": "Accelerometer"
        },
        "answer": "C",
        "explanation": "Direct Current (DC) motors provide continuous high-speed rotation and are standard for driving robot wheels."
      },
      {
        "id": 15,
        "question": "Which actuator is designed for accurate angular positioning?",
        "options": {
          "A": "Pneumatic Cylinder",
          "B": "Hydraulic Motor",
          "C": "Ultrasonic Sensor",
          "D": "Servo Motor"
        },
        "answer": "D",
        "explanation": "Servo motors contain internal feedback mechanisms to precisely control the angular position of their output shaft."
      },
      {
        "id": 16,
        "question": "Which actuator moves in discrete steps?",
        "options": {
          "A": "Pneumatic Motor",
          "B": "Hydraulic Motor",
          "C": "Stepper Motor",
          "D": "DC Motor"
        },
        "answer": "C",
        "explanation": "Stepper motors rotate in fixed, incremental angles (steps) by energizing electromagnetic coils in sequence."
      },
      {
        "id": 17,
        "question": "The controller in a robot is responsible for:",
        "options": {
          "A": "Detecting obstacles",
          "B": "Generating mechanical motion",
          "C": "Measuring distance",
          "D": "Processing information and making decisions"
        },
        "answer": "D",
        "explanation": "The controller acts as the 'brain' of the robot, executing software, processing sensor inputs, and sending control commands to actuators."
      },
      {
        "id": 18,
        "question": "Which component converts analog signals into digital values?",
        "options": {
          "A": "Servo Motor",
          "B": "End Effector",
          "C": "Pneumatic Cylinder",
          "D": "Analog-to-Digital Converter"
        },
        "answer": "D",
        "explanation": "An Analog-to-Digital Converter (ADC) translates continuous analog voltages from sensors into discrete digital numbers readable by microcontrollers."
      },
      {
        "id": 19,
        "question": "Operational amplifiers are commonly associated with:",
        "options": {
          "A": "Object grasping",
          "B": "Wheel rotation",
          "C": "Signal processing",
          "D": "Mechanical movement"
        },
        "answer": "C",
        "explanation": "Operational amplifiers (op-amps) are key electronic components used to amplify, filter, and process analog signals."
      },
      {
        "id": 20,
        "question": "Storage hardware is mainly used for:",
        "options": {
          "A": "Saving data and programs",
          "B": "Measuring speed",
          "C": "Moving robot joints",
          "D": "Detecting obstacles"
        },
        "answer": "A",
        "explanation": "Storage devices (like flash memory or EEPROM) hold the robot's operating system, control algorithms, and recorded data."
      },
      {
        "id": 21,
        "question": "Robot systems are composed of links connected by:",
        "options": {
          "A": "Sensors",
          "B": "Controllers",
          "C": "Batteries",
          "D": "Joints"
        },
        "answer": "D",
        "explanation": "The mechanical structure of a robot consists of rigid links connected together by joints that allow relative motion."
      },
      {
        "id": 22,
        "question": "A revolute joint allows:",
        "options": {
          "A": "No motion",
          "B": "Rotational motion",
          "C": "Linear motion",
          "D": "Random motion"
        },
        "answer": "B",
        "explanation": "A revolute joint (or hinge joint) provides a single axis of rotation, allowing angular motion between two links."
      },
      {
        "id": 23,
        "question": "A prismatic joint allows:",
        "options": {
          "A": "Oscillating motion",
          "B": "Circular motion",
          "C": "Rotational motion",
          "D": "Linear motion"
        },
        "answer": "D",
        "explanation": "A prismatic joint (or sliding joint) enables linear sliding motion along a single axis between two links."
      },
      {
        "id": 24,
        "question": "A revolute joint has:",
        "options": {
          "A": "Six degrees of freedom",
          "B": "Two degrees of freedom",
          "C": "Three degrees of freedom",
          "D": "One degree of freedom"
        },
        "answer": "D",
        "explanation": "A standard revolute joint allows rotation about a single axis, which corresponds to one degree of freedom (1 DOF)."
      },
      {
        "id": 25,
        "question": "A Hooke joint has:",
        "options": {
          "A": "Four degrees of freedom",
          "B": "Three degrees of freedom",
          "C": "Two degrees of freedom",
          "D": "One degree of freedom"
        },
        "answer": "C",
        "explanation": "A Hooke joint (universal joint) connects two shafts and allows rotation about two orthogonal axes, giving it two degrees of freedom (2 DOF)."
      },
      {
        "id": 26,
        "question": "A spherical joint provides:",
        "options": {
          "A": "Two degrees of freedom",
          "B": "Zero degrees of freedom",
          "C": "One degree of freedom",
          "D": "Three degrees of freedom"
        },
        "answer": "D",
        "explanation": "A spherical joint (ball-and-socket joint) allows rotational motion about three orthogonal axes (pitch, roll, yaw), yielding three degrees of freedom (3 DOF)."
      },
      {
        "id": 27,
        "question": "A manipulator is generally classified based on:",
        "options": {
          "A": "The wrist joints only",
          "B": "The first three arm joints",
          "C": "The sensor type",
          "D": "The end effector shape"
        },
        "answer": "B",
        "explanation": "Robotic manipulators (arms) are classified (e.g., Cartesian, Cylindrical, Spherical, SCARA, Articulated) by the configuration of their first three main joints (which position the wrist)."
      },
      {
        "id": 28,
        "question": "The wrist is located between:",
        "options": {
          "A": "Battery and Controller",
          "B": "Wheel and Motor",
          "C": "Sensor and Controller",
          "D": "Arm and End Effector"
        },
        "answer": "D",
        "explanation": "The wrist assembly connects the main positioning arm (manipulator body) to the tool or gripper (end effector)."
      },
      {
        "id": 29,
        "question": "Wrist joints are usually:",
        "options": {
          "A": "Fixed Joints",
          "B": "Prismatic Joints",
          "C": "Hooke Joints",
          "D": "Revolute Joints"
        },
        "answer": "D",
        "explanation": "Robot wrist assemblies typically use compact, intersecting revolute joints to orient the end effector in space."
      },
      {
        "id": 30,
        "question": "The main function of the wrist assembly is to:",
        "options": {
          "A": "Supply electrical power",
          "B": "Measure distance",
          "C": "Store robot data",
          "D": "Orient the end effector"
        },
        "answer": "D",
        "explanation": "While the arm body positions the wrist in 3D space, the wrist assembly itself orientates the end effector (tool/gripper) to align with the target."
      },
      {
        "id": 31,
        "question": "The body and arm mainly determine:",
        "options": {
          "A": "Battery voltage",
          "B": "End effector color",
          "C": "Global position of the end effector",
          "D": "Sensor range"
        },
        "answer": "C",
        "explanation": "The first three degrees of freedom in the robot body and arm are primarily responsible for moving the wrist (and thus the end effector) to the desired spatial coordinates (positioning)."
      },
      {
        "id": 32,
        "question": "Common wrist motions include:",
        "options": {
          "A": "Roll, Pitch, and Yaw",
          "B": "Speed, Torque, and Power",
          "C": "Input, Output, and Memory",
          "D": "Voltage, Current, and Resistance"
        },
        "answer": "A",
        "explanation": "Roll (rotation around wrist axis), Pitch (up/down rotation), and Yaw (side-to-side rotation) are the three typical rotational degrees of freedom in a wrist."
      },
      {
        "id": 33,
        "question": "An end effector is:",
        "options": {
          "A": "A power source",
          "B": "The tool attached to the robot",
          "C": "A type of sensor",
          "D": "The robot controller"
        },
        "answer": "B",
        "explanation": "An end effector is the device or tool mounted at the end of a robot arm that interacts directly with the task (e.g., grippers, welding torches, paint sprayers)."
      },
      {
        "id": 34,
        "question": "Which type of end effector is used to hold objects?",
        "options": {
          "A": "Gripper",
          "B": "Controller",
          "C": "Sensor",
          "D": "Encoder"
        },
        "answer": "A",
        "explanation": "Grippers are mechanical end effectors designed to grasp, hold, and release physical objects during manipulation."
      },
      {
        "id": 35,
        "question": "Which type of end effector performs manufacturing tasks?",
        "options": {
          "A": "Tool",
          "B": "Sensor",
          "C": "Motor",
          "D": "Gripper"
        },
        "answer": "A",
        "explanation": "Tool-type end effectors are specialized instruments (like welding heads, drills, glue dispensers) that perform manufacturing operations on workpieces."
      },
      {
        "id": 36,
        "question": "Spot welding is an example of:",
        "options": {
          "A": "Vision sensor",
          "B": "Controller function",
          "C": "Gripper-type end effector",
          "D": "Tool-type end effector"
        },
        "answer": "D",
        "explanation": "A spot welding gun is a production tool attached to the robot wrist, making it a tool-type end effector."
      },
      {
        "id": 37,
        "question": "Spray painting is commonly performed using:",
        "options": {
          "A": "Accelerometer",
          "B": "Tool-type end effector",
          "C": "Proximity sensor",
          "D": "Hooke joint"
        },
        "answer": "B",
        "explanation": "A spray painting gun is a manufacturing tool attached to the robot wrist, making it a tool-type end effector."
      },
      {
        "id": 38,
        "question": "Perception in robotics is mainly achieved through:",
        "options": {
          "A": "Actuators",
          "B": "Batteries",
          "C": "Wheels",
          "D": "Sensors"
        },
        "answer": "D",
        "explanation": "Robots acquire information about their state and environment (perception) through various onboard sensors."
      },
      {
        "id": 39,
        "question": "Sensors provide information about:",
        "options": {
          "A": "Only the actuators",
          "B": "Only the battery",
          "C": "Only the controller",
          "D": "The robot and its environment"
        },
        "answer": "D",
        "explanation": "Sensors measure both the robot's internal variables (proprioception, e.g., joint angle, battery level) and external world conditions (exteroception, e.g., distance to walls)."
      },
      {
        "id": 40,
        "question": "The main purpose of robotic system integration is:",
        "options": {
          "A": "Increase battery size",
          "B": "Remove controllers",
          "C": "Make all components work together",
          "D": "Reduce sensor count"
        },
        "answer": "C",
        "explanation": "System integration in robotics involves combining sensors, actuators, controllers, software, and mechanical structure into a cohesive system that operates harmoniously to achieve a goal."
      }
    ]
  },
  "3": {
    "id": "3",
    "titleEn": "Lecture 3: Sensors & Perception",
    "titleAr": "المحاضرة 3: المستشعرات والإدراك",
    "descEn": "Covers sensor classification, wheel encoders, compasses, gyroscopes, GPS/dGPS, range finders (Time of Flight, ultrasonic, laser), active/passive beacons, and mapping basics.",
    "descAr": "تغطي تصنيف الحساسات، مشفرات العجلات، البوصلة، الجيروسكوب، نظام تحديد المواقع (GPS/dGPS)، حساسات المدى (ToF، السونار، والليزر)، والعلامات الإرشادية.",
    "questions": [
      {
        "id": 1,
        "question": "The main purpose of sensors in robotics is to:",
        "options": {
          "A": "Collect information about the environment",
          "B": "Generate mechanical power",
          "C": "Move robot wheels directly",
          "D": "Store robot programs"
        },
        "answer": "A",
        "explanation": "Sensors are input devices that enable a robot to perceive and gather information about its internal state and the surrounding physical environment."
      },
      {
        "id": 2,
        "question": "Sensor performance refers to:",
        "options": {
          "A": "The motor efficiency",
          "B": "How well a sensor measures information",
          "C": "The speed of robot movement",
          "D": "The battery capacity"
        },
        "answer": "B",
        "explanation": "Sensor performance defines metrics such as resolution, accuracy, precision, and response time, describing how well a sensor measures physical quantities."
      },
      {
        "id": 3,
        "question": "Sensor error is important because:",
        "options": {
          "A": "Maps are always correct",
          "B": "Motors create no noise",
          "C": "Sensors always fail",
          "D": "Measurements are never perfectly accurate"
        },
        "answer": "D",
        "explanation": "Physical sensors are subject to noise, calibration errors, and environmental disturbances, meaning real-world measurements are never perfectly accurate."
      },
      {
        "id": 4,
        "question": "In mobile robotics, uncertainty mainly comes from:",
        "options": {
          "A": "Screen resolution",
          "B": "Robot color",
          "C": "Sensor and motion errors",
          "D": "Processor brand"
        },
        "answer": "C",
        "explanation": "Uncertainty in robotics is caused by noisy sensor readings (perceptual uncertainty) and slippage or bumps in robot movement (motion uncertainty)."
      },
      {
        "id": 5,
        "question": "A multi-modal error distribution means:",
        "options": {
          "A": "Only one value is possible",
          "B": "All measurements are identical",
          "C": "No uncertainty exists",
          "D": "Multiple likely values may exist"
        },
        "answer": "D",
        "explanation": "A multi-modal probability distribution has multiple peaks, indicating that there are multiple distinct, likely state hypotheses (e.g., in a symmetric environment)."
      },
      {
        "id": 6,
        "question": "Wheel encoders are mainly used to measure:",
        "options": {
          "A": "Wheel rotation",
          "B": "Battery voltage",
          "C": "Light intensity",
          "D": "Temperature"
        },
        "answer": "A",
        "explanation": "Wheel encoders track the angular rotation of the robot's wheels by counting electrical pulses from rotating discs."
      },
      {
        "id": 7,
        "question": "Encoders are commonly used for:",
        "options": {
          "A": "Odometry",
          "B": "Measuring sound",
          "C": "Detecting colors",
          "D": "Mapping walls"
        },
        "answer": "A",
        "explanation": "encoders measure wheel turns, which are integrated over time to estimate the robot's relative path and position, a process known as odometry."
      },
      {
        "id": 8,
        "question": "Odometry estimates robot motion using:",
        "options": {
          "A": "Wheel movement information",
          "B": "Camera images only",
          "C": "GPS satellites only",
          "D": "Laser reflections only"
        },
        "answer": "A",
        "explanation": "Odometry calculates the robot's position based on cumulative feedback from wheel encoders."
      },
      {
        "id": 9,
        "question": "A disadvantage of odometry is:",
        "options": {
          "A": "High satellite dependency",
          "B": "Noisy images",
          "C": "Accumulated error over time",
          "D": "Infinite accuracy"
        },
        "answer": "C",
        "explanation": "Since odometry integrates incremental changes, small errors (like wheel slip or calibration mismatch) accumulate unboundedly over time, causing drift."
      },
      {
        "id": 10,
        "question": "A heading sensor measures:",
        "options": {
          "A": "Robot temperature",
          "B": "Robot weight",
          "C": "Robot speed",
          "D": "Robot orientation"
        },
        "answer": "D",
        "explanation": "Heading sensors measure the absolute or relative angular orientation (yaw/direction) of the robot."
      },
      {
        "id": 11,
        "question": "A compass measures orientation relative to:",
        "options": {
          "A": "Laser beams",
          "B": "Earth's magnetic field",
          "C": "GPS satellites",
          "D": "Sound waves"
        },
        "answer": "B",
        "explanation": "Magnetic compasses detect the direction of the Earth's magnetic field lines to find magnetic North."
      },
      {
        "id": 12,
        "question": "A compass is mainly affected by:",
        "options": {
          "A": "Wheel diameter",
          "B": "Magnetic disturbances",
          "C": "Battery level",
          "D": "Camera resolution"
        },
        "answer": "B",
        "explanation": "Compasses are vulnerable to local magnetic disturbances caused by indoor steel structures, power lines, and robot motors."
      },
      {
        "id": 13,
        "question": "A gyroscope measures:",
        "options": {
          "A": "Angular rotation",
          "B": "Light intensity",
          "C": "Linear distance",
          "D": "Air pressure"
        },
        "answer": "A",
        "explanation": "Gyroscopes measure angular velocity (rate of rotation) about their measurement axes."
      },
      {
        "id": 14,
        "question": "Gyroscopes are commonly used to estimate:",
        "options": {
          "A": "Orientation changes",
          "B": "GPS coordinates",
          "C": "Temperature",
          "D": "Wheel diameter"
        },
        "answer": "A",
        "explanation": "Integrating the angular rate of a gyroscope over time yields an estimate of the change in the robot's orientation."
      },
      {
        "id": 15,
        "question": "An optical gyroscope operates using:",
        "options": {
          "A": "Springs",
          "B": "Magnets only",
          "C": "Sound",
          "D": "Light"
        },
        "answer": "D",
        "explanation": "Optical gyroscopes (like fiber-optic or ring laser gyros) utilize the Sagnac effect, measuring the phase shift between counter-propagating light beams to detect rotation."
      },
      {
        "id": 16,
        "question": "GPS stands for:",
        "options": {
          "A": "General Position Sensor",
          "B": "Ground Position Service",
          "C": "Global Processing System",
          "D": "Global Positioning System"
        },
        "answer": "D",
        "explanation": "GPS stands for Global Positioning System, a satellite-based navigation network."
      },
      {
        "id": 17,
        "question": "GPS is mainly used to determine:",
        "options": {
          "A": "Battery voltage",
          "B": "Position",
          "C": "Motor speed",
          "D": "Temperature"
        },
        "answer": "B",
        "explanation": "GPS receiver chips trilaterate signals from orbiting satellites to calculate global latitude, longitude, and altitude."
      },
      {
        "id": 18,
        "question": "GPS relies on:",
        "options": {
          "A": "Lasers",
          "B": "Wheels",
          "C": "Magnets",
          "D": "Satellites"
        },
        "answer": "D",
        "explanation": "A GPS receiver requires line-of-sight signals from a constellation of orbiting global positioning satellites."
      },
      {
        "id": 19,
        "question": "GPS accuracy may decrease because of:",
        "options": {
          "A": "Large wheels",
          "B": "Fast processors",
          "C": "High battery level",
          "D": "Signal errors and noise"
        },
        "answer": "D",
        "explanation": "Atmospheric interference, satellite clock errors, and multi-path reflections (urban canyons) introduce noise and reduce GPS accuracy."
      },
      {
        "id": 20,
        "question": "dGPS stands for:",
        "options": {
          "A": "Direct GPS",
          "B": "Digital GPS",
          "C": "Differential GPS",
          "D": "Dynamic GPS"
        },
        "answer": "C",
        "explanation": "dGPS stands for Differential Global Positioning System."
      },
      {
        "id": 21,
        "question": "Compared to normal GPS, dGPS provides:",
        "options": {
          "A": "Faster wheel rotation",
          "B": "Lower accuracy",
          "C": "No position estimate",
          "D": "Higher accuracy"
        },
        "answer": "D",
        "explanation": "By correcting common atmospheric and timing errors, dGPS provides significantly higher positioning accuracy (often down to centimeter levels) than standard GPS."
      },
      {
        "id": 22,
        "question": "dGPS improves positioning by using:",
        "options": {
          "A": "Stronger motors",
          "B": "Larger batteries",
          "C": "Correction information",
          "D": "Better cameras"
        },
        "answer": "C",
        "explanation": "dGPS uses static ground reference stations with precisely known positions to calculate and broadcast error correction signals to mobile receivers."
      },
      {
        "id": 23,
        "question": "Range sensors are used to measure:",
        "options": {
          "A": "Voltage",
          "B": "Temperature",
          "C": "Distance",
          "D": "Weight"
        },
        "answer": "C",
        "explanation": "Range sensors measure the physical distance between the sensor and surrounding obstacles."
      },
      {
        "id": 24,
        "question": "Many range sensors use the principle of:",
        "options": {
          "A": "Fluid Pressure",
          "B": "Thermal Expansion",
          "C": "Time of Flight",
          "D": "Magnetic Induction"
        },
        "answer": "C",
        "explanation": "Time of Flight (ToF) is a core method where the sensor measures how long a transmitted signal takes to bounce off an object and return."
      },
      {
        "id": 25,
        "question": "Time of Flight measures:",
        "options": {
          "A": "Wheel acceleration time",
          "B": "Battery charging time",
          "C": "CPU processing time",
          "D": "Travel time of a signal"
        },
        "answer": "D",
        "explanation": "ToF measures the propagation time of an emitted wave (sound or light) traveling to a target and returning."
      },
      {
        "id": 26,
        "question": "Ultrasonic sensors use:",
        "options": {
          "A": "Radio waves",
          "B": "Magnetic fields",
          "C": "Sound waves",
          "D": "Light waves"
        },
        "answer": "C",
        "explanation": "Ultrasonic range finders transmit high-frequency acoustic sound pulses that are inaudible to human ears."
      },
      {
        "id": 27,
        "question": "Ultrasonic sensors estimate distance by measuring:",
        "options": {
          "A": "Voltage level",
          "B": "Echo return time",
          "C": "Wheel rotation",
          "D": "Compass heading"
        },
        "answer": "B",
        "explanation": "They calculate range using the formula: distance = (speed of sound * echo travel time) / 2."
      },
      {
        "id": 28,
        "question": "Ultrasonic sensors belong to:",
        "options": {
          "A": "Mechanical actuators",
          "B": "Motion controllers",
          "C": "Passive sensors",
          "D": "Active sensors"
        },
        "answer": "D",
        "explanation": "They are active sensors because they emit their own energy (sound pulses) into the environment to take measurements."
      },
      {
        "id": 29,
        "question": "Laser range sensors use:",
        "options": {
          "A": "Sound waves",
          "B": "Electromagnetic waves",
          "C": "Water pressure",
          "D": "Springs"
        },
        "answer": "B",
        "explanation": "Laser range sensors (LiDAR) project concentrated light beams, which are electromagnetic waves."
      },
      {
        "id": 30,
        "question": "Laser range sensors also use:",
        "options": {
          "A": "Time of Flight",
          "B": "Magnetic fields",
          "C": "Temperature change",
          "D": "Wheel rotation"
        },
        "answer": "A",
        "explanation": "Many laser sensors calculate distance by measuring the precise Time of Flight of light pulses."
      },
      {
        "id": 31,
        "question": "Compared to ultrasonic sensors, laser sensors usually provide:",
        "options": {
          "A": "No distance data",
          "B": "Higher precision",
          "C": "Lower precision",
          "D": "Only temperature data"
        },
        "answer": "B",
        "explanation": "Because light has a narrow beam width and travels faster, laser sensors provide much higher resolution, precision, and range than sonar."
      },
      {
        "id": 32,
        "question": "Laser range finders are commonly used for:",
        "options": {
          "A": "Signal encryption",
          "B": "Battery charging",
          "C": "Motor cooling",
          "D": "Localization and Mapping"
        },
        "answer": "D",
        "explanation": "LiDAR scanners provide detailed 2D or 3D point clouds of the surroundings, serving as the primary sensor for localization and mapping (SLAM)."
      },
      {
        "id": 33,
        "question": "Ground-based beacons help robots determine:",
        "options": {
          "A": "Wheel diameter",
          "B": "Position",
          "C": "Battery status",
          "D": "Color"
        },
        "answer": "B",
        "explanation": "Beacons are markers placed at fixed, known locations in the environment that robots detect to trilaterate or triangulate their positions."
      },
      {
        "id": 34,
        "question": "Active beacons typically:",
        "options": {
          "A": "Emit signals",
          "B": "Rotate wheels",
          "C": "Generate torque",
          "D": "Absorb signals only"
        },
        "answer": "A",
        "explanation": "Active beacons actively transmit signals (such as ultrasound, radio frequency, or infrared) that the robot receives to calculate range or bearing."
      },
      {
        "id": 35,
        "question": "Passive beacons generally:",
        "options": {
          "A": "Reflect or provide reference information",
          "B": "Produce sound continuously",
          "C": "Rotate mechanically",
          "D": "Generate power"
        },
        "answer": "A",
        "explanation": "Passive beacons do not emit signals; instead, they reflect signal beams (like retro-reflective cylinders for LiDAR) or present visual markers (like QR codes or AprilTags)."
      },
      {
        "id": 36,
        "question": "Localization means:",
        "options": {
          "A": "Building a battery model",
          "B": "Detecting voltage",
          "C": "Estimating robot position",
          "D": "Measuring motor speed"
        },
        "answer": "C",
        "explanation": "Localization is the process of estimating the robot's position and orientation (pose) relative to an environment map."
      },
      {
        "id": 37,
        "question": "Mapping means:",
        "options": {
          "A": "Measuring wheel speed",
          "B": "Creating a representation of the environment",
          "C": "Calculating torque",
          "D": "Tracking battery charge"
        },
        "answer": "B",
        "explanation": "Mapping is the process of constructing a spatial representation (map) of the surrounding environment using sensor measurements."
      },
      {
        "id": 38,
        "question": "A robot performing localization tries to determine:",
        "options": {
          "A": "How many sensors it has",
          "B": "Where it is",
          "C": "What color it is",
          "D": "How much power it consumes"
        },
        "answer": "B",
        "explanation": "The key question of localization is: 'Where am I?'"
      },
      {
        "id": 39,
        "question": "A robot performing mapping tries to determine:",
        "options": {
          "A": "The battery voltage",
          "B": "The CPU speed",
          "C": "What the environment looks like",
          "D": "The motor temperature"
        },
        "answer": "C",
        "explanation": "The key question of mapping is: 'What does the world look like?'"
      },
      {
        "id": 40,
        "question": "Which pair is most directly related to robot navigation?",
        "options": {
          "A": "USB and Arduino",
          "B": "Servo and DC Motor",
          "C": "Battery and Charger",
          "D": "Localization and Mapping"
        },
        "answer": "D",
        "explanation": "To navigate successfully, a robot must be able to estimate where it is (localization) and represent obstacles (mapping)."
      }
    ]
  },
  "4": {
    "id": "4",
    "titleEn": "Lecture 4: Actuators & Motors",
    "titleAr": "المحاضرة 4: المشغلات والمحركات",
    "descEn": "Covers the role of actuators, DC motor parts, H-Bridges, Stepper Motor step modes, Servo Motor wiring, and pulse control mechanics.",
    "descAr": "تغطي دور المشغلات، أجزاء محرك التيار المستمر (DC)، جسر H، أنماط خطوة المحرك الخطوي، وتوصيل محرك السيرفو.",
    "questions": [
      {
        "id": 1,
        "question": "What is the main role of an actuator in a robot?",
        "options": {
          "A": "Store robot programs",
          "B": "Process sensor signals",
          "C": "Measure the environment",
          "D": "Affect the environment physically"
        },
        "answer": "D",
        "explanation": "Actuators are output devices that allow the robot to physically interact with or manipulate its environment."
      },
      {
        "id": 2,
        "question": "Actuators allow robots to:",
        "options": {
          "A": "Exert forces and move",
          "B": "Process images only",
          "C": "Calculate probabilities",
          "D": "Store sensor readings"
        },
        "answer": "A",
        "explanation": "By converting electrical signals into mechanical energy, actuators allow robots to move joints, drive wheels, and exert physical force."
      },
      {
        "id": 3,
        "question": "Which of the following is an actuator type?",
        "options": {
          "A": "Microphone",
          "B": "Electric Motor",
          "C": "Camera Sensor",
          "D": "Laser Scanner"
        },
        "answer": "B",
        "explanation": "Electric motors are active components that produce movement, making them actuators. Cameras, scanners, and microphones are input sensors."
      },
      {
        "id": 4,
        "question": "Which actuator is most common in mobile robots?",
        "options": {
          "A": "Artificial Muscle",
          "B": "Hydraulic Cylinder",
          "C": "Electric Motor",
          "D": "Pneumatic Pump"
        },
        "answer": "C",
        "explanation": "Electric motors are clean, lightweight, highly efficient, and easily controllable, making them the most popular actuator for mobile robots."
      },
      {
        "id": 5,
        "question": "Electric motors mainly convert:",
        "options": {
          "A": "Light energy to mechanical energy",
          "B": "Mechanical energy to electrical energy",
          "C": "Thermal energy to electrical energy",
          "D": "Electrical energy to mechanical energy"
        },
        "answer": "D",
        "explanation": "Electric motors convert electrical power from a battery or supply into mechanical torque and rotation."
      },
      {
        "id": 6,
        "question": "When voltage is applied to a motor, it produces:",
        "options": {
          "A": "Heat and light",
          "B": "Pressure and flow",
          "C": "Sound and vibration",
          "D": "Speed and torque"
        },
        "answer": "D",
        "explanation": "The mechanical outputs of an active electric motor are rotation speed (rpm) and rotational force (torque)."
      },
      {
        "id": 7,
        "question": "Electric actuators are generally:",
        "options": {
          "A": "Always slow",
          "B": "Always expensive",
          "C": "Easy to control",
          "D": "Difficult to control"
        },
        "answer": "C",
        "explanation": "Electric actuators can be easily controlled via voltage levels, PWM signals, or microcontrollers, unlike complex hydraulic or pneumatic systems."
      },
      {
        "id": 8,
        "question": "Typical motor speeds are approximately:",
        "options": {
          "A": "10–100 rpm",
          "B": "20000–50000 rpm",
          "C": "1000–10000 rpm",
          "D": "100–500 rpm"
        },
        "answer": "C",
        "explanation": "Raw electric motors typically run at high speeds between 1000 and 10000 revolutions per minute (rpm) and often require gearboxes to reduce speed and increase torque."
      },
      {
        "id": 9,
        "question": "Which type of motion is most common in electric motors?",
        "options": {
          "A": "Vertical motion",
          "B": "Random motion",
          "C": "Rotational motion",
          "D": "Oscillating motion"
        },
        "answer": "C",
        "explanation": "Standard electric motors generate continuous rotational motion around their shaft axis."
      },
      {
        "id": 10,
        "question": "Which motor type was discussed in the lecture?",
        "options": {
          "A": "Turbine Motor",
          "B": "Steam Motor",
          "C": "Jet Motor",
          "D": "DC Motor"
        },
        "answer": "D",
        "explanation": "The lecture focuses on Direct Current (DC) motors, Stepper motors, and Servo motors."
      },
      {
        "id": 11,
        "question": "Electric motors generate force because of:",
        "options": {
          "A": "Gravity and friction",
          "B": "Chemical reactions",
          "C": "Current in a magnetic field",
          "D": "Air pressure changes"
        },
        "answer": "C",
        "explanation": "Based on electromagnetism (Lorentz Force), a current-carrying wire inside a magnetic field experiences a physical force that rotates the motor shaft."
      },
      {
        "id": 12,
        "question": "The stationary part of a DC motor is called:",
        "options": {
          "A": "Brush",
          "B": "Stator",
          "C": "Rotor",
          "D": "Shaft"
        },
        "answer": "B",
        "explanation": "The stator is the stationary outer shell of the motor, usually containing permanent magnets or field windings."
      },
      {
        "id": 13,
        "question": "The rotating part of a DC motor is called:",
        "options": {
          "A": "Housing",
          "B": "Stator",
          "C": "Armature",
          "D": "Bearing"
        },
        "answer": "C",
        "explanation": "The armature (or rotor) is the central core that rotates, containing the coils through which current is fed."
      },
      {
        "id": 14,
        "question": "The commutator is used to:",
        "options": {
          "A": "Measure speed",
          "B": "Reduce torque",
          "C": "Reverse current direction",
          "D": "Increase battery voltage"
        },
        "answer": "C",
        "explanation": "The commutator is a split ring that reverses the direction of the electric current in the armature coils every half rotation, ensuring continuous one-way rotation."
      },
      {
        "id": 15,
        "question": "Brushes are used to:",
        "options": {
          "A": "Cool the motor",
          "B": "Increase rotation speed",
          "C": "Deliver current to coils",
          "D": "Reduce motor size"
        },
        "answer": "C",
        "explanation": "Brushes are sliding contacts (often carbon) that make electrical contact with the rotating commutator to deliver electrical current to the coils."
      },
      {
        "id": 16,
        "question": "In a DC motor, the commutator reverses current:",
        "options": {
          "A": "Only at startup",
          "B": "Once per minute",
          "C": "Never",
          "D": "Every cycle"
        },
        "answer": "D",
        "explanation": "To maintain continuous shaft rotation, the commutator reverses the current direction inside the rotating coils every rotation cycle (specifically every half rotation)."
      },
      {
        "id": 17,
        "question": "During commutation, the motor continues rotating because of:",
        "options": {
          "A": "Inertia",
          "B": "Gravity",
          "C": "Air pressure",
          "D": "Friction"
        },
        "answer": "A",
        "explanation": "When the brushes briefly cross the gaps between commutator segments (where torque drops to zero), the mechanical inertia of the rotating shaft keeps it moving."
      },
      {
        "id": 18,
        "question": "Electric motors are commonly used in:",
        "options": {
          "A": "Operating systems",
          "B": "Network devices",
          "C": "Power windows",
          "D": "Robot software"
        },
        "answer": "C",
        "explanation": "DC motors are commonly found in automotive systems like power windows, windshield wipers, and locks."
      },
      {
        "id": 19,
        "question": "An H-Bridge is commonly used for:",
        "options": {
          "A": "Sensor calibration",
          "B": "Voltage measurement",
          "C": "DC motor control",
          "D": "Data transmission"
        },
        "answer": "C",
        "explanation": "An H-Bridge is an electronic circuit consisting of four switches that allows voltage to be applied across a load (like a DC motor) in either direction, enabling bidirectional rotation."
      },
      {
        "id": 20,
        "question": "Motor speed control is often achieved by controlling:",
        "options": {
          "A": "Resistance",
          "B": "Current",
          "C": "Weight",
          "D": "Temperature"
        },
        "answer": "B",
        "explanation": "Controlling the current (or average voltage via PWM duty cycles) adjusts the electromagnetic torque, which determines rotation speed."
      },
      {
        "id": 21,
        "question": "A stepper motor moves in:",
        "options": {
          "A": "Fixed speed only",
          "B": "Continuous rotation only",
          "C": "Discrete steps",
          "D": "Random angles"
        },
        "answer": "C",
        "explanation": "Stepper motors divide a full rotation into a large number of equal, discrete angular steps, allowing precise position control."
      },
      {
        "id": 22,
        "question": "In full-step operation, the example motor rotates:",
        "options": {
          "A": "45° per step",
          "B": "30° per step",
          "C": "15° per step",
          "D": "90° per step"
        },
        "answer": "D",
        "explanation": "In full-step mode (single coil excitation phases in the example), the motor rotates 90 degrees per step."
      },
      {
        "id": 23,
        "question": "In half-step operation, the example motor rotates:",
        "options": {
          "A": "90° per step",
          "B": "45° per step",
          "C": "22.5° per step",
          "D": "180° per step"
        },
        "answer": "B",
        "explanation": "Half-step mode alternates between exciting one coil and two coils, halving the angular step size (90° becomes 45°)."
      },
      {
        "id": 24,
        "question": "Stepper motors use:",
        "options": {
          "A": "Springs",
          "B": "Hydraulic pumps",
          "C": "Electromagnets",
          "D": "Air compressors"
        },
        "answer": "C",
        "explanation": "The stator of a stepper motor consists of multiple electromagnets that are energized in sequence to pull the magnetic rotor."
      },
      {
        "id": 25,
        "question": "Stepper motors can operate:",
        "options": {
          "A": "Closed loop only",
          "B": "Without power",
          "C": "Open loop",
          "D": "Without coils"
        },
        "answer": "C",
        "explanation": "Since they move in precise steps, stepper motors can achieve accurate positioning 'open loop' without requiring feedback sensors."
      },
      {
        "id": 26,
        "question": "An advantage of stepper motors is:",
        "options": {
          "A": "Simple construction",
          "B": "High maintenance",
          "C": "Low precision",
          "D": "Complex control"
        },
        "answer": "A",
        "explanation": "Stepper motors have a brushless design and simple mechanical construction, making them durable and low maintenance."
      },
      {
        "id": 27,
        "question": "Another advantage of stepper motors is:",
        "options": {
          "A": "Complex wiring",
          "B": "High power loss",
          "C": "Poor positioning",
          "D": "Low cost control"
        },
        "answer": "D",
        "explanation": "Because they do not require high-resolution feedback encoders, they offer low-cost precise positioning control."
      },
      {
        "id": 28,
        "question": "A disadvantage of stepper motors is:",
        "options": {
          "A": "Higher current consumption",
          "B": "Low positioning accuracy",
          "C": "Complex sensing",
          "D": "Poor reliability"
        },
        "answer": "A",
        "explanation": "Stepper motors consume maximum current continuously even when static (to hold position), leading to higher power consumption and heat."
      },
      {
        "id": 29,
        "question": "Stepper motors produce high torque at:",
        "options": {
          "A": "High speeds",
          "B": "Zero load",
          "C": "Low speeds",
          "D": "Maximum voltage"
        },
        "answer": "C",
        "explanation": "Unlike DC motors, stepper motors have high holding torque and output peak torque at low speeds. Torque drops off rapidly at high speeds."
      },
      {
        "id": 30,
        "question": "Stepper motors are less likely to:",
        "options": {
          "A": "Rotate",
          "B": "Energize",
          "C": "Stall or slip",
          "D": "Accelerate"
        },
        "answer": "C",
        "explanation": "In the lecture, stepper motors are described as robust actuators that will not slip or stall unless their load rating is exceeded."
      },
      {
        "id": 31,
        "question": "A typical servo motor rotates approximately:",
        "options": {
          "A": "720°",
          "B": "180°",
          "C": "360°",
          "D": "Unlimited rotation"
        },
        "answer": "B",
        "explanation": "Standard hobby servo motors are restricted by mechanical stops to rotate within a range of approximately 0 to 180 degrees."
      },
      {
        "id": 32,
        "question": "Servo motors are controlled by:",
        "options": {
          "A": "Desired angle",
          "B": "Desired current",
          "C": "Desired voltage",
          "D": "Desired speed only"
        },
        "answer": "A",
        "explanation": "Servos are closed-loop position controllers; you command them to go to a specific target angle, and their internal electronics drive them there."
      },
      {
        "id": 33,
        "question": "Servo motors contain:",
        "options": {
          "A": "Position sensor",
          "B": "Hydraulic valve",
          "C": "Air compressor",
          "D": "Laser scanner"
        },
        "answer": "A",
        "explanation": "To perform closed-loop control, a servo contains a DC motor, a gear train, and a built-in position feedback sensor (usually a potentiometer)."
      },
      {
        "id": 34,
        "question": "A servo motor usually provides:",
        "options": {
          "A": "High pressure",
          "B": "High temperature",
          "C": "High voltage",
          "D": "High torque"
        },
        "answer": "D",
        "explanation": "Due to their integrated high-reduction gearboxes, servos generate high torque outputs relative to their compact size."
      },
      {
        "id": 35,
        "question": "A servo motor is connected using:",
        "options": {
          "A": "Five wires",
          "B": "Two wires",
          "C": "Four wires",
          "D": "Three wires"
        },
        "answer": "D",
        "explanation": "Hobby servos typically use a standard 3-wire connector."
      },
      {
        "id": 36,
        "question": "The three servo wires are:",
        "options": {
          "A": "Input, Output, Reset",
          "B": "Power, Ground, Control",
          "C": "Voltage, Sensor, Clock",
          "D": "Data, Clock, Ground"
        },
        "answer": "B",
        "explanation": "The wires are color-coded for Power (usually red/positive), Ground (black or brown), and Control Signal (white, yellow, or orange)."
      },
      {
        "id": 37,
        "question": "Servo position is determined by:",
        "options": {
          "A": "Pulse duration",
          "B": "Pulse frequency only",
          "C": "Supply current",
          "D": "Coil resistance"
        },
        "answer": "A",
        "explanation": "The control signal is a PWM pulse train, where the duration (width) of the pulse determines the target angle of the servo horn."
      },
      {
        "id": 38,
        "question": "A pulse of 1.5 ms corresponds to:",
        "options": {
          "A": "180°",
          "B": "0°",
          "C": "45°",
          "D": "90°"
        },
        "answer": "D",
        "explanation": "In standard servo signaling, a 1.5 ms pulse commands the servo to move to its neutral center position (90 degrees)."
      },
      {
        "id": 39,
        "question": "A pulse shorter than 1.5 ms moves the servo closer to:",
        "options": {
          "A": "0°",
          "B": "360°",
          "C": "180°",
          "D": "90°"
        },
        "answer": "A",
        "explanation": "Pulses shorter than 1.5 ms (down to 1.0 ms) turn the servo counter-clockwise towards 0 degrees, while longer pulses (up to 2.0 ms) turn it towards 180 degrees."
      },
      {
        "id": 40,
        "question": "Which Arduino command moves a servo to a specific angle?",
        "options": {
          "A": "digitalWrite(angle)",
          "B": "analogWrite(angle)",
          "C": "myservo.write(angle)",
          "D": "servoMove(angle)"
        },
        "answer": "C",
        "explanation": "Using the Arduino Servo library, the `.write(angle)` command controls the servo to rotate to a specific angle between 0 and 180."
      }
    ]
  },
  "5": {
    "id": "5",
    "titleEn": "Lecture 5: Arduino & Microcontrollers",
    "titleAr": "المحاضرة 5: الأردوينو والمتحكمات الدقيقة",
    "descEn": "Covers Arduino hardware architecture, digital and analog inputs/outputs, Pulse Width Modulation (PWM), Analog-to-Digital Converter (ADC), and serial communication.",
    "descAr": "تغطي بنية الأردوينو، المداخل والمخارج الرقمية والتناظرية، تعديل عرض النبضة (PWM)، المحول التناظري الرقمي (ADC)، والاتصال التسلسلي.",
    "questions": [
      {
        "id": 1,
        "question": "Arduino was originally developed mainly to:",
        "options": {
          "A": "Control satellites",
          "B": "Design operating systems",
          "C": "Build industrial robots",
          "D": "Teach electronics quickly"
        },
        "answer": "D",
        "explanation": "Arduino was created at the Interaction Design Institute Ivrea as an easy-to-use prototyping platform for students to learn electronics and coding quickly."
      },
      {
        "id": 2,
        "question": "Which component is used to connect Arduino to a computer?",
        "options": {
          "A": "USB Port",
          "B": "Power Jack",
          "C": "Reset Pin",
          "D": "PWM Pin"
        },
        "answer": "A",
        "explanation": "The USB port connects the Arduino board to the computer to upload programs (sketches) and perform serial communication."
      },
      {
        "id": 3,
        "question": "A Shield is:",
        "options": {
          "A": "A memory chip",
          "B": "A programming language",
          "C": "A sensor type",
          "D": "An expansion board"
        },
        "answer": "D",
        "explanation": "Shields are modular expansion boards that plug directly onto the top of the Arduino header pins to add extra capabilities (like Wi-Fi, motor control, or GPS)."
      },
      {
        "id": 4,
        "question": "From the microcontroller perspective, an input is:",
        "options": {
          "A": "Signal leaving the board",
          "B": "Communication output",
          "C": "Signal entering the board",
          "D": "Power supply only"
        },
        "answer": "C",
        "explanation": "Inputs are electronic signals entering the microcontroller pins from external components (like push buttons or sensors)."
      },
      {
        "id": 5,
        "question": "Which device is considered an input?",
        "options": {
          "A": "Push Button",
          "B": "Buzzer",
          "C": "LED",
          "D": "Servo Motor"
        },
        "answer": "A",
        "explanation": "A push button is an input device because it sends a signal (voltage level changes) to the microcontroller when pressed."
      },
      {
        "id": 6,
        "question": "Which device is considered an output?",
        "options": {
          "A": "Flex Sensor",
          "B": "Temperature Sensor",
          "C": "Light Sensor",
          "D": "LED"
        },
        "answer": "D",
        "explanation": "An LED is an output device because the microcontroller controls it by sending voltage out to turn it on or off."
      },
      {
        "id": 7,
        "question": "A digital signal has:",
        "options": {
          "A": "ON and OFF states",
          "B": "Infinite values",
          "C": "Continuous values",
          "D": "Analog levels"
        },
        "answer": "A",
        "explanation": "Digital signals are discrete and binary, meaning they only have two states: ON (HIGH/1/5V) or OFF (LOW/0/0V)."
      },
      {
        "id": 8,
        "question": "An analog signal can have:",
        "options": {
          "A": "Only binary values",
          "B": "A range of values",
          "C": "Only integer values",
          "D": "Only HIGH and LOW"
        },
        "answer": "B",
        "explanation": "Analog signals are continuous, meaning they can represent any value within a range over time."
      },
      {
        "id": 9,
        "question": "Which function runs only once?",
        "options": {
          "A": "loop()",
          "B": "delay()",
          "C": "pinMode()",
          "D": "setup()"
        },
        "answer": "D",
        "explanation": "The setup() function is called exactly once when the Arduino board starts up or resets. It is used to initialize variables, pin modes, etc."
      },
      {
        "id": 10,
        "question": "Which function runs repeatedly?",
        "options": {
          "A": "digitalWrite()",
          "B": "setup()",
          "C": "analogRead()",
          "D": "loop()"
        },
        "answer": "D",
        "explanation": "The loop() function executes consecutively in a continuous loop, allowing your Arduino program to react and control hardware actively."
      },
      {
        "id": 11,
        "question": "What is the purpose of comments in code?",
        "options": {
          "A": "Control hardware",
          "B": "Store variables",
          "C": "Explain the code",
          "D": "Execute commands"
        },
        "answer": "C",
        "explanation": "Comments are human-readable annotations that explain the functionality of the code and are ignored by the compiler."
      },
      {
        "id": 12,
        "question": "Which symbol starts a single-line comment?",
        "options": {
          "A": "**",
          "B": "//",
          "C": "##",
          "D": "<!--"
        },
        "answer": "B",
        "explanation": "Double forward slashes // indicate a single-line comment in Arduino (C/C++) programming."
      },
      {
        "id": 13,
        "question": "Which command sets a pin as output?",
        "options": {
          "A": "delay(1000)",
          "B": "digitalWrite(13, HIGH)",
          "C": "pinMode(13, OUTPUT)",
          "D": "analogWrite(13, 255)"
        },
        "answer": "C",
        "explanation": "The pinMode() command configures a specific digital pin to behave either as an INPUT or an OUTPUT."
      },
      {
        "id": 14,
        "question": "Which command turns an LED ON?",
        "options": {
          "A": "pinMode(pin, INPUT)",
          "B": "analogRead(pin)",
          "C": "digitalWrite(pin, HIGH)",
          "D": "digitalWrite(pin, LOW)"
        },
        "answer": "C",
        "explanation": "The digitalWrite() command writes a HIGH (5V) or LOW (0V) level to a digital pin. Writing HIGH turns the connected LED on."
      },
      {
        "id": 15,
        "question": "What does delay(1000) mean?",
        "options": {
          "A": "Wait 100 milliseconds",
          "B": "Wait 1 second",
          "C": "Wait 100 seconds",
          "D": "Wait 10 seconds"
        },
        "answer": "B",
        "explanation": "The delay() function pauses program execution for the specified time in milliseconds. 1000 milliseconds equals exactly 1 second."
      },
      {
        "id": 16,
        "question": "Arduino commands are:",
        "options": {
          "A": "Case-sensitive",
          "B": "Randomized",
          "C": "Optional",
          "D": "Case-insensitive"
        },
        "answer": "A",
        "explanation": "Like C/C++, Arduino programming is case-sensitive, meaning commands like digitalWrite and digitalwrite are treated as entirely different."
      },
      {
        "id": 17,
        "question": "A global variable can be accessed:",
        "options": {
          "A": "Throughout the program",
          "B": "Inside loop only",
          "C": "Inside one function only",
          "D": "Inside setup only"
        },
        "answer": "A",
        "explanation": "Global variables are declared outside of all functions (usually at the very top of the file) and can be accessed by any part of the program."
      },
      {
        "id": 18,
        "question": "PWM stands for:",
        "options": {
          "A": "Power Width Modulation",
          "B": "Pulse Wireless Mode",
          "C": "Pulse Width Modulation",
          "D": "Pulse Wave Measurement"
        },
        "answer": "C",
        "explanation": "PWM stands for Pulse Width Modulation, a technique used to simulate analog outcomes with digital signals by modulating the width of digital pulses."
      },
      {
        "id": 19,
        "question": "PWM is used to mimic:",
        "options": {
          "A": "Serial communication",
          "B": "Digital input",
          "C": "Analog output",
          "D": "Memory storage"
        },
        "answer": "C",
        "explanation": "By cycling a digital pin on and off extremely quickly at varying duty cycles, PWM mimics intermediate analog voltage levels (e.g. to dim LEDs or drive motors)."
      },
      {
        "id": 20,
        "question": "Which pins support PWM on Arduino Uno?",
        "options": {
          "A": "3,5,6,9,10,11",
          "B": "7,8,9,10,11,12",
          "C": "2,4,6,8,10,12",
          "D": "0,1,2,3,4,5"
        },
        "answer": "A",
        "explanation": "On the Arduino Uno, PWM pins are denoted by a tilde symbol (~) next to the pin number: pins 3, 5, 6, 9, 10, and 11."
      },
      {
        "id": 21,
        "question": "What is the valid range of analogWrite() values?",
        "options": {
          "A": "0–255",
          "B": "1–255",
          "C": "0–1023",
          "D": "0–100"
        },
        "answer": "A",
        "explanation": "The analogWrite() command accepts an 8-bit duty cycle value ranging from 0 (always off) to 255 (always on)."
      },
      {
        "id": 22,
        "question": "analogWrite(pin,255) produces approximately:",
        "options": {
          "A": "0V",
          "B": "2.5V",
          "C": "5V",
          "D": "1V"
        },
        "answer": "C",
        "explanation": "A duty cycle of 255 (100%) holds the pin continuously HIGH, outputting the maximum voltage of approximately 5V."
      },
      {
        "id": 23,
        "question": "analogWrite(pin,0) produces approximately:",
        "options": {
          "A": "0V",
          "B": "2.5V",
          "C": "3.3V",
          "D": "5V"
        },
        "answer": "A",
        "explanation": "A duty cycle of 0 (0%) keeps the pin continuously LOW, outputting approximately 0V."
      },
      {
        "id": 24,
        "question": "Which project introduces PWM?",
        "options": {
          "A": "Button",
          "B": "Serial",
          "C": "Fade",
          "D": "Blink"
        },
        "answer": "C",
        "explanation": "The standard 'Fade' example sketch demonstrates how to fade an LED on a PWM pin by gradually altering duty cycles."
      },
      {
        "id": 25,
        "question": "Which project is considered the \"Hello World\" of Arduino?",
        "options": {
          "A": "Sensor Test",
          "B": "Blink",
          "C": "Fade",
          "D": "Button"
        },
        "answer": "B",
        "explanation": "The standard 'Blink' sketch, which continuously toggles a pin high and low to flash an LED, is the introductory project for Arduino."
      },
      {
        "id": 26,
        "question": "Which command reads a digital input?",
        "options": {
          "A": "digitalRead()",
          "B": "analogRead()",
          "C": "analogWrite()",
          "D": "digitalWrite()"
        },
        "answer": "A",
        "explanation": "The digitalRead() command reads the physical state of a digital pin, returning either HIGH or LOW."
      },
      {
        "id": 27,
        "question": "Digital input values are:",
        "options": {
          "A": "0–1023",
          "B": "0–255",
          "C": "Positive only",
          "D": "HIGH or LOW"
        },
        "answer": "D",
        "explanation": "Digital inputs are binary and return either HIGH (when sensing a high voltage state like 5V) or LOW (0V)."
      },
      {
        "id": 28,
        "question": "Which command configures a digital pin for input?",
        "options": {
          "A": "digitalRead(pin)",
          "B": "digitalWrite(pin)",
          "C": "pinMode(pin, INPUT)",
          "D": "analogRead(pin)"
        },
        "answer": "C",
        "explanation": "Using pinMode(pin, INPUT) sets the specified pin to a high-impedance state, making it suitable for reading sensor signals."
      },
      {
        "id": 29,
        "question": "Which statement checks a condition?",
        "options": {
          "A": "while()",
          "B": "switch()",
          "C": "for()",
          "D": "if()"
        },
        "answer": "D",
        "explanation": "The if statement is a conditional branching statement that executes a block of code if the expression inside evaluates to true."
      },
      {
        "id": 30,
        "question": "analogRead() uses Arduino’s:",
        "options": {
          "A": "DAC",
          "B": "PWM",
          "C": "ADC",
          "D": "RAM"
        },
        "answer": "C",
        "explanation": "The analogRead() command reads incoming analog voltage signals using the microcontroller's internal Analog-to-Digital Converter (ADC)."
      },
      {
        "id": 31,
        "question": "Arduino Uno uses a _____ ADC.",
        "options": {
          "A": "10-bit",
          "B": "32-bit",
          "C": "16-bit",
          "D": "8-bit"
        },
        "answer": "A",
        "explanation": "The ATmega328P microcontroller on the Arduino Uno has a 10-bit Analog-to-Digital Converter."
      },
      {
        "id": 32,
        "question": "analogRead() returns values between:",
        "options": {
          "A": "0 and 1023",
          "B": "0 and 100",
          "C": "1 and 1024",
          "D": "0 and 255"
        },
        "answer": "A",
        "explanation": "Since the ADC is 10-bit, it maps analog voltages between 0V and 5V to discrete integer values from 0 to 1023 (2^10 - 1)."
      },
      {
        "id": 33,
        "question": "A voltage of 5V corresponds approximately to:",
        "options": {
          "A": "512",
          "B": "255",
          "C": "0",
          "D": "1023"
        },
        "answer": "D",
        "explanation": "With a 5V reference voltage, the maximum input of 5V corresponds to the maximum 10-bit converter code, which is 1023."
      },
      {
        "id": 34,
        "question": "A voltage of 0V corresponds approximately to:",
        "options": {
          "A": "0",
          "B": "255",
          "C": "1023",
          "D": "512"
        },
        "answer": "A",
        "explanation": "An input voltage of 0V corresponds to the minimum 10-bit converter code, which is 0."
      },
      {
        "id": 35,
        "question": "Which pins are dedicated to serial communication?",
        "options": {
          "A": "2 and 3",
          "B": "12 and 13",
          "C": "0 and 1",
          "D": "4 and 5"
        },
        "answer": "C",
        "explanation": "On the Arduino Uno, digital pin 0 (RX) and pin 1 (TX) are hardware serial pins dedicated to receiving and transmitting data."
      },
      {
        "id": 36,
        "question": "Serial communication transfers data as:",
        "options": {
          "A": "Zeros and Ones",
          "B": "Analog Voltages",
          "C": "Sound Signals",
          "D": "Images"
        },
        "answer": "A",
        "explanation": "Data is transferred as a sequential stream of binary pulses (ones and zeros / HIGH and LOW voltages) over the communication line."
      },
      {
        "id": 37,
        "question": "Which command starts serial communication?",
        "options": {
          "A": "Serial.end()",
          "B": "Serial.begin()",
          "C": "Serial.print()",
          "D": "Serial.read()"
        },
        "answer": "B",
        "explanation": "The Serial.begin() command configures the baud rate (speed) and opens the serial communication port."
      },
      {
        "id": 38,
        "question": "What does Serial.print() do?",
        "options": {
          "A": "Reads input",
          "B": "Stops communication",
          "C": "Prints without newline",
          "D": "Prints with newline"
        },
        "answer": "C",
        "explanation": "The Serial.print() command transmits data to the computer over the USB serial line as text, without adding a carriage return or newline."
      },
      {
        "id": 39,
        "question": "What does Serial.println() do?",
        "options": {
          "A": "Prints and moves to next line",
          "B": "Reads sensor value",
          "C": "Starts communication",
          "D": "Delays execution"
        },
        "answer": "A",
        "explanation": "The Serial.println() command prints data followed by a carriage return and line feed characters, moving the cursor to the next line."
      },
      {
        "id": 40,
        "question": "Which statement about analog sensors is TRUE?",
        "options": {
          "A": "They return only 0 or 1",
          "B": "They produce a range of values",
          "C": "They produce only HIGH/LOW",
          "D": "They use digitalWrite()"
        },
        "answer": "B",
        "explanation": "Analog sensors output a continuous, varying range of electrical voltages corresponding to physical stimuli, which the ADC reads as a range of values."
      }
    ]
  },
  "6": {
    "id": "6",
    "titleEn": "Lecture 6: Intro to Probabilistic Robotics",
    "titleAr": "المحاضرة 6: مقدمة في الروبوتات الاحتمالية",
    "descEn": "Covers the key philosophy of Probabilistic Robotics, discrete and continuous random variables, joint/conditional probabilities, independence, total probability, and Bayes Rule basics.",
    "descAr": "تغطي الفلسفة الأساسية للروبوتات الاحتمالية، المتغيرات العشوائية المنفصلة والمستمرة، الاحتمالات المشتركة والشرطية، الاستقلالية، الاحتمال الكلي، وقاعدة بايز.",
    "questions": [
      {
        "id": 1,
        "question": "What is the key idea of Probabilistic Robotics?",
        "options": {
          "A": "Explicit representation of uncertainty",
          "B": "Eliminating all uncertainty",
          "C": "Controlling robot motion",
          "D": "Building maps automatically"
        },
        "answer": "A",
        "explanation": "Probabilistic Robotics relies on the idea of explicitly representing and managing uncertainty using probability theory rather than ignoring it."
      },
      {
        "id": 2,
        "question": "In probability theory, P(A) denotes:",
        "options": {
          "A": "Probability that A is false",
          "B": "Joint probability",
          "C": "Conditional probability",
          "D": "Probability that A is true"
        },
        "answer": "D",
        "explanation": "P(A) represents the probability that the event or statement A is true."
      },
      {
        "id": 3,
        "question": "A random variable is:",
        "options": {
          "A": "A sensor model",
          "B": "A fixed measurement",
          "C": "A control command",
          "D": "A variable with uncertain value"
        },
        "answer": "D",
        "explanation": "A random variable is a variable whose actual value is subject to variations due to chance or uncertainty."
      },
      {
        "id": 4,
        "question": "A discrete random variable takes values from:",
        "options": {
          "A": "A countable set",
          "B": "Infinite dimensions",
          "C": "A probability density",
          "D": "A continuous interval"
        },
        "answer": "A",
        "explanation": "Discrete random variables can only take values from a finite or countably infinite set of outcomes."
      },
      {
        "id": 5,
        "question": "P(X = xi) in the discrete case is called:",
        "options": {
          "A": "Probability Mass Function",
          "B": "Probability Density Function",
          "C": "Observation Function",
          "D": "Transition Function"
        },
        "answer": "A",
        "explanation": "In discrete probability distributions, the function mapping outcomes to their probabilities is called the Probability Mass Function (PMF)."
      },
      {
        "id": 6,
        "question": "A continuous random variable takes values from:",
        "options": {
          "A": "A continuum",
          "B": "A countable set",
          "C": "A discrete set",
          "D": "A finite set"
        },
        "answer": "A",
        "explanation": "Continuous random variables can take any real value within a continuous range or interval (continuum)."
      },
      {
        "id": 7,
        "question": "p(x) in the continuous case is called:",
        "options": {
          "A": "Transition Probability",
          "B": "Probability Mass Function",
          "C": "Sensor Model",
          "D": "Probability Density Function"
        },
        "answer": "D",
        "explanation": "For continuous variables, the probability of any single point is zero; we use a Probability Density Function (PDF) to find probabilities over ranges via integration."
      },
      {
        "id": 8,
        "question": "In the discrete case, probabilities must:",
        "options": {
          "A": "Be equal",
          "B": "Sum to zero",
          "C": "Sum to one",
          "D": "Be independent"
        },
        "answer": "C",
        "explanation": "The sum of the probabilities of all mutually exclusive outcomes in a sample space must equal exactly 1."
      },
      {
        "id": 9,
        "question": "In the continuous case, the integral of the pdf must equal:",
        "options": {
          "A": "∞",
          "B": "1",
          "C": "0.5",
          "D": "0"
        },
        "answer": "B",
        "explanation": "The total area under the probability density curve must equal 1, representing absolute certainty that the variable falls somewhere in the domain."
      },
      {
        "id": 10,
        "question": "P(x,y) represents:",
        "options": {
          "A": "Prior probability",
          "B": "Marginal probability",
          "C": "Conditional probability",
          "D": "Joint probability"
        },
        "answer": "D",
        "explanation": "P(X=x and Y=y) represents the joint probability of both events occurring simultaneously."
      },
      {
        "id": 11,
        "question": "P(x|y) represents:",
        "options": {
          "A": "Marginal probability",
          "B": "Prior probability",
          "C": "Conditional probability",
          "D": "Joint probability"
        },
        "answer": "C",
        "explanation": "P(x|y) denotes the conditional probability of X occurring given that event Y has already occurred."
      },
      {
        "id": 12,
        "question": "The relationship between joint and conditional probability is:",
        "options": {
          "A": "P(x,y)=P(x)-P(y)",
          "B": "P(x,y)=P(x)+P(y)",
          "C": "P(x,y)=P(x)/P(y)",
          "D": "P(x,y)=P(x|y)P(y)"
        },
        "answer": "D",
        "explanation": "The definition of conditional probability dictates that P(x,y) = P(x|y) * P(y) (often called the Product Rule)."
      },
      {
        "id": 13,
        "question": "Two variables are independent if:",
        "options": {
          "A": "P(x,y)=1",
          "B": "P(x,y)=P(x)-P(y)",
          "C": "P(x,y)=P(x)P(y)",
          "D": "P(x,y)=P(x)+P(y)"
        },
        "answer": "C",
        "explanation": "X and Y are independent if and only if their joint probability is the product of their individual marginal probabilities."
      },
      {
        "id": 14,
        "question": "If X and Y are independent, then:",
        "options": {
          "A": "P(x|y)=P(y)",
          "B": "P(x|y)=P(x)",
          "C": "P(x|y)=1",
          "D": "P(x|y)=0"
        },
        "answer": "B",
        "explanation": "If variables are independent, knowing Y tells us nothing about X; therefore, P(x|y) is simply P(x)."
      },
      {
        "id": 15,
        "question": "Marginalization is used to:",
        "options": {
          "A": "Compute actions",
          "B": "Normalize distributions",
          "C": "Add variables",
          "D": "Eliminate variables"
        },
        "answer": "D",
        "explanation": "Marginalization (or the sum-out rule) removes variables from a joint distribution by summing/integrating over all of their possible values."
      },
      {
        "id": 16,
        "question": "The Law of Total Probability is used to:",
        "options": {
          "A": "Compute probabilities over all cases",
          "B": "Compute sensor noise",
          "C": "Remove uncertainty",
          "D": "Define independence"
        },
        "answer": "A",
        "explanation": "The Law of Total Probability calculates the marginal probability of an event by summing the joint probabilities over all possible conditions."
      },
      {
        "id": 17,
        "question": "Bayes Formula is mainly used to compute:",
        "options": {
          "A": "Motion probability",
          "B": "Sensor noise",
          "C": "State transition",
          "D": "Posterior probability"
        },
        "answer": "D",
        "explanation": "Bayes Formula computes the posterior probability of a state given a prior belief and a new measurement likelihood."
      },
      {
        "id": 18,
        "question": "Bayes Rule combines:",
        "options": {
          "A": "Maps and landmarks",
          "B": "Prior and likelihood",
          "C": "Motion and control",
          "D": "Sensors and motors"
        },
        "answer": "B",
        "explanation": "Bayes Rule updates a prior belief by multiplying it by the likelihood of the new measurement (and normalizing)."
      },
      {
        "id": 19,
        "question": "In Bayes Rule, P(x) is called:",
        "options": {
          "A": "Likelihood",
          "B": "Evidence",
          "C": "Prior probability",
          "D": "Posterior probability"
        },
        "answer": "C",
        "explanation": "P(x) represents the prior probability of state x before incorporating the latest measurement."
      },
      {
        "id": 20,
        "question": "In Bayes Rule, P(z|x) is called:",
        "options": {
          "A": "Prior",
          "B": "Marginal",
          "C": "Posterior",
          "D": "Likelihood"
        },
        "answer": "D",
        "explanation": "P(z|x) represents the likelihood of observing measurement z given that the system is in state x."
      },
      {
        "id": 21,
        "question": "The denominator in Bayes Rule is often called:",
        "options": {
          "A": "State",
          "B": "Evidence",
          "C": "Likelihood",
          "D": "Prior"
        },
        "answer": "B",
        "explanation": "The denominator P(z) is the marginal probability of measurement z, commonly referred to as the evidence or normalization term."
      },
      {
        "id": 22,
        "question": "Why is normalization needed?",
        "options": {
          "A": "To make probabilities sum to one",
          "B": "To increase certainty",
          "C": "To reduce dimensions",
          "D": "To remove noise"
        },
        "answer": "A",
        "explanation": "Since the denominator behaves as a constant scaling factor, we normalize the updated values to guarantee they sum to 1."
      },
      {
        "id": 23,
        "question": "P(open|z) is an example of:",
        "options": {
          "A": "Diagnostic reasoning",
          "B": "Causal reasoning",
          "C": "Independent reasoning",
          "D": "Marginal reasoning"
        },
        "answer": "A",
        "explanation": "Estimating the state ('open') given sensor measurements ('z') is diagnostic reasoning."
      },
      {
        "id": 24,
        "question": "P(z|open) is an example of:",
        "options": {
          "A": "Marginalization",
          "B": "Conditional independence",
          "C": "Diagnostic reasoning",
          "D": "Causal reasoning"
        },
        "answer": "D",
        "explanation": "Predicting sensor data ('z') given a known system state ('open') is causal reasoning."
      },
      {
        "id": 25,
        "question": "Why is causal knowledge often preferred?",
        "options": {
          "A": "Eliminates uncertainty",
          "B": "Requires no data",
          "C": "More accurate always",
          "D": "Easier to obtain"
        },
        "answer": "D",
        "explanation": "It is much easier to model how a sensor behaves given a known state (causal) than to map sensor readings back to states directly (diagnostic)."
      },
      {
        "id": 26,
        "question": "In the door example, P(z=open|open)=",
        "options": {
          "A": "0.2",
          "B": "0.6",
          "C": "0.3",
          "D": "0.5"
        },
        "answer": "B",
        "explanation": "In Sebastian Thrun's classic door sensing model, a sensor has a 60% (0.6) chance of correctly detecting an open door as open."
      },
      {
        "id": 27,
        "question": "In the same example, P(z=open|closed)=",
        "options": {
          "A": "0.5",
          "B": "0.2",
          "C": "0.6",
          "D": "0.8"
        },
        "answer": "B",
        "explanation": "In Thrun's model, there is a 20% (0.2) chance that the sensor incorrectly detects a closed door as open (false positive)."
      }
    ]
  },
  "7": {
    "id": "7",
    "titleEn": "Lecture 7: Bayes Filters Foundations",
    "titleAr": "المحاضرة 7: أساسيات مرشحات بايز",
    "descEn": "Covers Bayes Rule, diagnostic and causal reasoning, Markov assumption, state transitions (prediction step), measurement updates (correction step), and the classic door-sensing example.",
    "descAr": "تغطي قاعدة بايز، الاستدلال السببي والتشخيصي، فرضية ماركوف، التنبؤ (نموذج الحركة)، التصحيح (نموذج الحساس)، ومثال استشعار الباب الكلاسيكي.",
    "questions": [
      {
        "id": 1,
        "question": "What is the main purpose of a Bayes Filter?",
        "options": {
          "A": "Build an environment map",
          "B": "Reduce sensor noise",
          "C": "Estimate the system state",
          "D": "Control robot motion"
        },
        "answer": "C",
        "explanation": "The primary purpose of a Bayes Filter is to recursively estimate the state of a dynamic system (like a robot) from noisy observations and controls."
      },
      {
        "id": 2,
        "question": "Bayes Rule is mainly used to compute:",
        "options": {
          "A": "Posterior probabilities",
          "B": "Control commands",
          "C": "Robot velocity",
          "D": "Sensor accuracy"
        },
        "answer": "A",
        "explanation": "Bayes Rule computes the posterior probability of a hypothesis (state) given prior beliefs and new evidence (sensor measurements)."
      },
      {
        "id": 3,
        "question": "Which probability is considered diagnostic reasoning?",
        "options": {
          "A": "P(open|z)",
          "B": "P(u|x)",
          "C": "P(x|u)",
          "D": "P(z|open)"
        },
        "answer": "A",
        "explanation": "Diagnostic reasoning infers the cause (e.g. door is open) given the symptom/effect (e.g. measurement z). Hence, it is represented as P(state|measurement)."
      },
      {
        "id": 4,
        "question": "Which probability is considered causal reasoning?",
        "options": {
          "A": "P(z|u)",
          "B": "P(x|z)",
          "C": "P(open|z)",
          "D": "P(z|open)"
        },
        "answer": "D",
        "explanation": "Causal reasoning predicts the effect (e.g. measurement z) given the cause (e.g. door is open). It is represented as P(measurement|state)."
      },
      {
        "id": 5,
        "question": "Why is causal knowledge often preferred?",
        "options": {
          "A": "Easier to obtain",
          "B": "More accurate always",
          "C": "Ignores uncertainty",
          "D": "Requires less data"
        },
        "answer": "A",
        "explanation": "Causal knowledge (e.g., how a sensor behaves given a known state) is much easier to model or obtain experimentally than diagnostic knowledge."
      },
      {
        "id": 6,
        "question": "In the door example, the first measurement indicates:",
        "options": {
          "A": "Door detected closed",
          "B": "Door detected open",
          "C": "Door moved",
          "D": "Door locked"
        },
        "answer": "B",
        "explanation": "In the classic door sensing example, the first measurement z1 indicates that the sensor detected the door as open."
      },
      {
        "id": 7,
        "question": "What happens when a second observation is received?",
        "options": {
          "A": "Evidence is combined",
          "B": "Probability disappears",
          "C": "State is fixed",
          "D": "Motion is ignored"
        },
        "answer": "A",
        "explanation": "Bayesian updating allows us to combine the evidence of multiple observations sequentially, multiplying their independent likelihoods to update the state belief."
      },
      {
        "id": 8,
        "question": "Recursive Bayesian Updating allows us to:",
        "options": {
          "A": "Avoid measurements",
          "B": "Eliminate uncertainty",
          "C": "Incorporate new observations",
          "D": "Ignore actions"
        },
        "answer": "C",
        "explanation": "Recursive updating integrates new observations over time to continually refine the state estimate without needing to re-process the entire measurement history."
      },
      {
        "id": 9,
        "question": "The Markov Assumption states that:",
        "options": {
          "A": "Sensors are perfect",
          "B": "Motion has no uncertainty",
          "C": "Current observation depends only on state",
          "D": "Observations are always identical"
        },
        "answer": "C",
        "explanation": "The Markov Assumption states that the current state is a sufficient statistic: future states and observations depend only on the current state, not on the past history."
      },
      {
        "id": 10,
        "question": "Under the Markov Assumption, zn is independent of previous observations if:",
        "options": {
          "A": "Map is known",
          "B": "Noise is zero",
          "C": "Control u is known",
          "D": "State x is known"
        },
        "answer": "D",
        "explanation": "If the state x is known, the measurement zn is conditionally independent of all historical states, measurements, and controls."
      },
      {
        "id": 11,
        "question": "Actions generally:",
        "options": {
          "A": "Improve sensors",
          "B": "Remove uncertainty",
          "C": "Increase uncertainty",
          "D": "Fix the state"
        },
        "answer": "C",
        "explanation": "Because physical actions are always noisy (slippage, wind, bumps), taking an action without sensing generally increases the entropy/uncertainty of the belief."
      },
      {
        "id": 12,
        "question": "Measurements generally:",
        "options": {
          "A": "Change the state",
          "B": "Increase uncertainty",
          "C": "Reduce uncertainty",
          "D": "Replace actions"
        },
        "answer": "C",
        "explanation": "Gathering sensor measurements extracts information from the environment, which generally reduces the uncertainty (entropy) of our state estimate."
      },
      {
        "id": 13,
        "question": "Which of the following is an action?",
        "options": {
          "A": "Robot measures distance",
          "B": "Robot receives sonar data",
          "C": "Robot detects a door",
          "D": "Robot moves forward"
        },
        "answer": "D",
        "explanation": "Moving forward is an action (control input u_t) that changes the actual physical state of the robot."
      },
      {
        "id": 14,
        "question": "The Action Model is represented by:",
        "options": {
          "A": "P(u|z)",
          "B": "P(x|z)",
          "C": "P(z|x)",
          "D": "P(x|u,x')"
        },
        "answer": "D",
        "explanation": "The action model represents the state transition probability P(x_t | u_t, x_{t-1}), describing the probability of moving from state x' to x using control u."
      },
      {
        "id": 15,
        "question": "The Sensor Model is represented by:",
        "options": {
          "A": "P(z|x)",
          "B": "P(u|x)",
          "C": "P(x|u,x')",
          "D": "P(x|z)"
        },
        "answer": "A",
        "explanation": "The sensor model (or measurement model) is represented by P(z_t | x_t), defining the likelihood of observing measurement z given state x."
      },
      {
        "id": 16,
        "question": "The Action Model describes:",
        "options": {
          "A": "Map uncertainty",
          "B": "State transition probability",
          "C": "Observation likelihood",
          "D": "Sensor accuracy"
        },
        "answer": "B",
        "explanation": "The action model defines the state transition probability, modeling the kinematics and dynamics of the robot."
      },
      {
        "id": 17,
        "question": "The Sensor Model describes:",
        "options": {
          "A": "Motion uncertainty",
          "B": "Observation likelihood",
          "C": "Control commands",
          "D": "State transition"
        },
        "answer": "B",
        "explanation": "The sensor model describes the likelihood of obtaining specific observations given a system state."
      },
      {
        "id": 18,
        "question": "In the \"close door\" example, the action succeeds:",
        "options": {
          "A": "90% of the time",
          "B": "60% of the time",
          "C": "80% of the time",
          "D": "50% of the time"
        },
        "answer": "A",
        "explanation": "In standard Bayes filter introductory examples, the control action ('pushing the door closed') succeeds with a probability of 0.9 (90%)."
      },
      {
        "id": 19,
        "question": "The posterior probability is also called:",
        "options": {
          "A": "State",
          "B": "Motion",
          "C": "Belief",
          "D": "Control"
        },
        "answer": "C",
        "explanation": "Belief (bel) represents the internal posterior probability distribution over state variables conditioned on all historical measurements and controls."
      },
      {
        "id": 20,
        "question": "A Bayes Filter requires:",
        "options": {
          "A": "Action model",
          "B": "Prior belief",
          "C": "Sensor model",
          "D": "All of the above"
        },
        "answer": "D",
        "explanation": "To execute a Bayes Filter, you must define the prior belief distribution, the state transition model, and the sensor measurement model."
      },
      {
        "id": 21,
        "question": "The Prediction Step mainly uses:",
        "options": {
          "A": "Landmark data",
          "B": "Action model",
          "C": "Sensor model",
          "D": "Measurement data"
        },
        "answer": "B",
        "explanation": "The Prediction step (total probability theorem integration) uses the action/motion model to update the state belief."
      },
      {
        "id": 22,
        "question": "The Correction Step mainly uses:",
        "options": {
          "A": "Control inputs",
          "B": "Action history",
          "C": "Motion model",
          "D": "Sensor model"
        },
        "answer": "D",
        "explanation": "The Correction step (Bayes rule update) uses the sensor/measurement model to refine the state belief based on real-world measurements."
      },
      {
        "id": 23,
        "question": "Another name for the Action Model is:",
        "options": {
          "A": "Landmark model",
          "B": "Observation model",
          "C": "Sensor model",
          "D": "Motion model"
        },
        "answer": "D",
        "explanation": "In robotics, the action model is commonly called the motion model or state transition model."
      },
      {
        "id": 24,
        "question": "Another name for the Sensor Model is:",
        "options": {
          "A": "Motion model",
          "B": "Transition model",
          "C": "Control model",
          "D": "Observation model"
        },
        "answer": "D",
        "explanation": "The sensor model is frequently referred to as the observation model or measurement model."
      },
      {
        "id": 25,
        "question": "Which step is performed first in Bayes Filtering?",
        "options": {
          "A": "Mapping",
          "B": "Correction",
          "C": "Prediction",
          "D": "Planning"
        },
        "answer": "C",
        "explanation": "An iteration of the Bayes Filter starts with the Prediction step (motion update), followed by the Correction step (measurement update)."
      },
      {
        "id": 26,
        "question": "Which step follows Prediction?",
        "options": {
          "A": "Mapping",
          "B": "Localization",
          "C": "Sampling",
          "D": "Correction"
        },
        "answer": "D",
        "explanation": "Once prediction updates the state belief based on action commands, the correction step incorporates sensor observations to adjust the belief."
      },
      {
        "id": 27,
        "question": "In the robot localization example, the initial belief is:",
        "options": {
          "A": "Uniform distribution",
          "B": "Zero probability",
          "C": "Single hypothesis",
          "D": "Gaussian distribution"
        },
        "answer": "A",
        "explanation": "If the robot starts with zero knowledge of its position (global localization), its initial belief is represented as a uniform distribution over the map."
      },
      {
        "id": 28,
        "question": "A uniform belief represents:",
        "options": {
          "A": "Maximum certainty",
          "B": "Perfect localization",
          "C": "Perfect sensing",
          "D": "Maximum uncertainty"
        },
        "answer": "D",
        "explanation": "A uniform distribution assigns equal probability to all possible states, representing maximum uncertainty (entropy)."
      },
      {
        "id": 29,
        "question": "After observing a door, the belief:",
        "options": {
          "A": "Concentrates near doors",
          "B": "Becomes deterministic",
          "C": "Disappears completely",
          "D": "Becomes uniform"
        },
        "answer": "A",
        "explanation": "Sensing a door increases the likelihood that the robot is at states containing doors, so the probability distribution spikes/concentrates at those locations."
      },
      {
        "id": 30,
        "question": "Multiple peaks in the belief distribution represent:",
        "options": {
          "A": "Multiple hypotheses",
          "B": "Multiple sensors",
          "C": "Multiple robots",
          "D": "Multiple actions"
        },
        "answer": "A",
        "explanation": "A multi-modal distribution (multiple peaks) indicates that the robot has multiple distinct hypotheses about its location (e.g. 'I could be in front of door A or door B')."
      },
      {
        "id": 31,
        "question": "Why do non-door locations still have nonzero probability?",
        "options": {
          "A": "Map is incomplete",
          "B": "Motion is perfect",
          "C": "State is fixed",
          "D": "Sensor uncertainty exists"
        },
        "answer": "D",
        "explanation": "Based on physical sensors being imperfect, false alarms are possible, retaining a small residual probability for other locations."
      },
      {
        "id": 32,
        "question": "After robot motion, the belief is:",
        "options": {
          "A": "Fixed and unchanged",
          "B": "Shifted and spread",
          "C": "Reduced to one point",
          "D": "Removed completely"
        },
        "answer": "B",
        "explanation": "Motion shifts the mean of the belief distribution (reflecting robot displacement) and spreads it out (reflecting the noise and uncertainty added by motion)."
      },
      {
        "id": 33,
        "question": "In the Prediction Equation, the term P(xt|ut,xt-1) represents:",
        "options": {
          "A": "Observation model",
          "B": "Measurement model",
          "C": "Sensor model",
          "D": "Motion model"
        },
        "answer": "D",
        "explanation": "This conditional probability term defines the likelihood of transitioning to state x_t from state x_{t-1} using control u_t, which is the motion model."
      },
      {
        "id": 34,
        "question": "In the Correction Equation, the term P(zt|xt) represents:",
        "options": {
          "A": "State model",
          "B": "Action model",
          "C": "Sensor model",
          "D": "Motion model"
        },
        "answer": "C",
        "explanation": "This conditional probability defines the likelihood of observing measurement z_t given state x_t, which is the sensor model."
      },
      {
        "id": 35,
        "question": "The normalization constant η is used to:",
        "options": {
          "A": "Increase certainty",
          "B": "Make probabilities sum to one",
          "C": "Reduce measurements",
          "D": "Remove noise"
        },
        "answer": "B",
        "explanation": "In Bayes Rule, η (eta) scales the numerator values so that the sum of the probabilities over all possible states equals exactly 1.0."
      },
      {
        "id": 36,
        "question": "In the door example after the first observation, the belief that the door is open becomes:",
        "options": {
          "A": "0.25",
          "B": "0.75",
          "C": "0.95",
          "D": "0.50"
        },
        "answer": "B",
        "explanation": "Calculated as: P(open|z) = [P(z|open)*P(open)] / [P(z|open)*P(open) + P(z|closed)*P(closed)] = [0.6*0.5] / [0.6*0.5 + 0.2*0.5] = 0.3/0.4 = 0.75."
      },
      {
        "id": 37,
        "question": "After the second action and observation, the belief that the door is open becomes approximately:",
        "options": {
          "A": "0.500",
          "B": "0.750",
          "C": "0.600",
          "D": "0.983"
        },
        "answer": "D",
        "explanation": "Following prediction and correction updates in the sequential model, the probability rises to approximately 0.983 due to cumulative sensory confirmation."
      },
      {
        "id": 38,
        "question": "Which statement is TRUE about Bayes Filters?",
        "options": {
          "A": "They combine actions and observations",
          "B": "They require perfect sensors",
          "C": "They ignore uncertainty",
          "D": "They use only measurements"
        },
        "answer": "A",
        "explanation": "Bayes Filters integrate both control actions (motion predictions) and sensor observations (measurements updates) to form a robust state estimate."
      },
      {
        "id": 39,
        "question": "Which algorithms are implementations of Bayes Filters?",
        "options": {
          "A": "A* and Dijkstra",
          "B": "DFS and BFS",
          "C": "Kalman Filter and Particle Filter",
          "D": "RRT and PRM"
        },
        "answer": "C",
        "explanation": "Kalman Filters (parametric representations) and Particle/Histogram Filters (non-parametric representations) are direct implementations of the Bayes Filter algorithm."
      },
      {
        "id": 40,
        "question": "The main idea of Bayes Filtering is:",
        "options": {
          "A": "Build maps recursively",
          "B": "Reduce state dimensions",
          "C": "Control robots recursively",
          "D": "Update belief recursively"
        },
        "answer": "D",
        "explanation": "The core philosophy is updating the state belief recursively over time using sequential streams of actions and measurements."
      }
    ]
  },
  "8": {
    "id": "8",
    "titleEn": "Lecture 8: Robot Localization & Histogram Filters",
    "titleAr": "المحاضرة 8: تحديد الموضع ومرشحات الهستوغرام",
    "descEn": "Covers localization objectives, Bayes filters, observability and symmetry, proprioceptive vs exteroceptive sensors, and Histogram Filters (grid-based non-parametric filters).",
    "descAr": "تغطي أهداف تحديد الموضع، مرشح بايز، قابلية الرصد والتماثل، الحساسات الذاتية والخارجية، ومرشح الهستوغرام.",
    "questions": [
      {
        "id": 1,
        "question": "What is the main objective of robot localization?",
        "options": {
          "A": "Reducing sensor noise",
          "B": "Controlling wheel motion",
          "C": "Building a complete map",
          "D": "Estimating the robot pose"
        },
        "answer": "D",
        "explanation": "Robot localization aims to estimate the position and orientation (pose) of the robot relative to a known map."
      },
      {
        "id": 2,
        "question": "The robot pose consists of:",
        "options": {
          "A": "Position and velocity",
          "B": "Distance and bearing",
          "C": "Velocity and heading",
          "D": "Position and orientation"
        },
        "answer": "D",
        "explanation": "The pose of a robot represents its spatial location (position coordinates) and its heading (orientation) in the environment."
      },
      {
        "id": 3,
        "question": "Bayes Filter is considered:",
        "options": {
          "A": "Deterministic algorithm",
          "B": "Planning algorithm",
          "C": "Recursive algorithm",
          "D": "Mapping algorithm"
        },
        "answer": "C",
        "explanation": "The Bayes Filter is a recursive algorithm, meaning it calculates the current belief using the belief from the previous time step and new inputs."
      },
      {
        "id": 4,
        "question": "Bayes Filter updates belief using:",
        "options": {
          "A": "Mapping and control",
          "B": "Motion and mapping",
          "C": "Sensors and planning",
          "D": "Motion and measurement"
        },
        "answer": "D",
        "explanation": "The belief is updated recursively through a prediction step (motion model) and a correction step (measurement/sensor model)."
      },
      {
        "id": 5,
        "question": "Which information is required to compute the new belief?",
        "options": {
          "A": "Previous belief and control",
          "B": "Previous belief, control, and measurement",
          "C": "Control and measurement",
          "D": "Previous belief and map"
        },
        "answer": "B",
        "explanation": "Computing the new belief requires the previous belief state, the control input u_t (action/motion), and the measurement z_t (sensor reading)."
      },
      {
        "id": 6,
        "question": "Why is the Bayes Filter not practical directly?",
        "options": {
          "A": "It assumes no noise",
          "B": "It ignores uncertainty",
          "C": "It uses no sensors",
          "D": "It requires many computations"
        },
        "answer": "D",
        "explanation": "Calculating the full probability distribution over continuous state spaces is computationally intractable, requiring integrals over infinite dimensions."
      },
      {
        "id": 7,
        "question": "Which of the following is a Gaussian Filter?",
        "options": {
          "A": "Markov Localization",
          "B": "Particle Filter",
          "C": "Extended Kalman Filter",
          "D": "Histogram Filter"
        },
        "answer": "C",
        "explanation": "The Extended Kalman Filter (EKF) is a parametric Gaussian filter. Histogram and Particle filters are non-parametric filters."
      },
      {
        "id": 8,
        "question": "Which of the following is a Non-Parametric Filter?",
        "options": {
          "A": "EKF",
          "B": "UKF",
          "C": "EIF",
          "D": "Histogram Filter"
        },
        "answer": "D",
        "explanation": "A Histogram Filter is a non-parametric filter because it decomposes the state space into discrete bins/cells without assuming a parametric function shape (like a Gaussian)."
      },
      {
        "id": 9,
        "question": "Observability refers to:",
        "options": {
          "A": "Ability to avoid obstacles",
          "B": "Ability to estimate pose",
          "C": "Ability to move faster",
          "D": "Ability to build maps"
        },
        "answer": "B",
        "explanation": "Observability measures whether the internal state (robot pose) can be uniquely determined/estimated from external sensor measurements."
      },
      {
        "id": 10,
        "question": "A system is not observable when:",
        "options": {
          "A": "The robot moves slowly",
          "B": "The control is noisy",
          "C": "The map is unknown",
          "D": "Sensors provide insufficient information"
        },
        "answer": "D",
        "explanation": "If the sensor measurements do not provide enough distinct constraints to resolve the state variables, the state is unobservable."
      },
      {
        "id": 11,
        "question": "In the observability example, the robot measures:",
        "options": {
          "A": "Battery voltage only",
          "B": "Landmark distance only",
          "C": "Wheel velocity only",
          "D": "Camera images only"
        },
        "answer": "B",
        "explanation": "In the lecture's example on observability, the robot measures only the distance (range) to a landmark."
      },
      {
        "id": 12,
        "question": "Why can two different paths satisfy the same measurements?",
        "options": {
          "A": "Sensors are perfect",
          "B": "Landmarks are moving",
          "C": "Motion is deterministic",
          "D": "Radial symmetry exists"
        },
        "answer": "D",
        "explanation": "Since measuring distance only gives a circle of possible locations around a landmark, radial symmetry can create identical distance signatures for different paths."
      },
      {
        "id": 13,
        "question": "In a symmetrical environment, localization may become:",
        "options": {
          "A": "Exact",
          "B": "Ambiguous",
          "C": "Noise free",
          "D": "Deterministic"
        },
        "answer": "B",
        "explanation": "Identical structures or symmetrical landmark configurations make it impossible to distinguish between different candidate positions, leading to ambiguity."
      },
      {
        "id": 14,
        "question": "A suitable robot motion can help:",
        "options": {
          "A": "Build maps faster",
          "B": "Increase wheel speed",
          "C": "Remove sensors",
          "D": "Reduce ambiguity"
        },
        "answer": "D",
        "explanation": "Active motion can break symmetry and allow exteroceptive sensors to gather unique measurements, reducing pose ambiguity."
      },
      {
        "id": 15,
        "question": "Measuring distances to three non-collinear landmarks can often:",
        "options": {
          "A": "Ignore measurements",
          "B": "Eliminate motion",
          "C": "Improve observability",
          "D": "Remove odometry"
        },
        "answer": "C",
        "explanation": "Trilateration (measuring range to three non-collinear points in 2D) provides a unique intersection point, making the system fully observable."
      },
      {
        "id": 16,
        "question": "Proprioceptive sensors are mainly used in:",
        "options": {
          "A": "Motion model",
          "B": "Mapping process",
          "C": "Planning process",
          "D": "Measurement model"
        },
        "answer": "A",
        "explanation": "Proprioceptive sensors (like wheel encoders, gyroscopes, IMUs) measure internal states/actions, which feed into the motion prediction model."
      },
      {
        "id": 17,
        "question": "Which of the following is a proprioceptive sensor?",
        "options": {
          "A": "Encoder",
          "B": "Sonar sensor",
          "C": "Laser scanner",
          "D": "Camera sensor"
        },
        "answer": "A",
        "explanation": "Wheel encoders are proprioceptive because they monitor the internal state of the robot's wheels (rotations)."
      },
      {
        "id": 18,
        "question": "The motion model predicts:",
        "options": {
          "A": "Sensor measurements",
          "B": "Future robot pose",
          "C": "Map features",
          "D": "Landmark locations"
        },
        "answer": "B",
        "explanation": "The motion model uses control inputs or odometry to project the robot's pose forward in time."
      },
      {
        "id": 19,
        "question": "Due to noise, the future pose is represented by:",
        "options": {
          "A": "Fixed coordinate",
          "B": "Probability distribution",
          "C": "Single value",
          "D": "Exact measurement"
        },
        "answer": "B",
        "explanation": "Noisy wheel slippage or bumps mean the future pose cannot be predicted with 100% certainty; hence it is modeled as a probability distribution."
      },
      {
        "id": 20,
        "question": "Different wheel diameters are an example of:",
        "options": {
          "A": "Random mapping",
          "B": "Measurement noise",
          "C": "Landmark error",
          "D": "Systematic noise"
        },
        "answer": "D",
        "explanation": "Wheel diameter mismatch is a systematic error (odometry bias) because it accumulates predictably in a specific direction over time."
      },
      {
        "id": 21,
        "question": "Hitting a bump is an example of:",
        "options": {
          "A": "Random noise source",
          "B": "Sensor calibration",
          "C": "Deterministic motion",
          "D": "Landmark error"
        },
        "answer": "A",
        "explanation": "Hitting a bump represents non-systematic/random noise because it is unpredictable and varies randomly in timing and severity."
      },
      {
        "id": 22,
        "question": "Using only odometry usually causes:",
        "options": {
          "A": "Error accumulation",
          "B": "Exact localization",
          "C": "Perfect tracking",
          "D": "Zero uncertainty"
        },
        "answer": "A",
        "explanation": "Odometry has no external references, meaning dead-reckoning errors accumulate unboundedly over time."
      },
      {
        "id": 23,
        "question": "Exteroceptive sensors are mainly used in:",
        "options": {
          "A": "Control design",
          "B": "Path planning",
          "C": "Motion model",
          "D": "Measurement model"
        },
        "answer": "D",
        "explanation": "Exteroceptive sensors (like LiDAR, cameras, sonars) observe the external environment, providing readings that match against the measurement model."
      },
      {
        "id": 24,
        "question": "Which sensor is considered exteroceptive?",
        "options": {
          "A": "Motor controller",
          "B": "Wheel encoder",
          "C": "Gyroscope",
          "D": "Laser scanner"
        },
        "answer": "D",
        "explanation": "A laser scanner is exteroceptive because it measures distance to external objects in the environment."
      },
      {
        "id": 25,
        "question": "The measurement model predicts:",
        "options": {
          "A": "Expected sensor reading",
          "B": "Future robot motion",
          "C": "Wheel rotation",
          "D": "Motor commands"
        },
        "answer": "A",
        "explanation": "The measurement model determines the probability of getting a specific sensor reading given a hypothesized robot pose."
      },
      {
        "id": 26,
        "question": "Which is a common Range Finder?",
        "options": {
          "A": "Sonar sensor",
          "B": "Wheel encoder",
          "C": "Gyroscope sensor",
          "D": "Motor driver"
        },
        "answer": "A",
        "explanation": "Sonar sensors measure range by sending acoustic pulses and timing their echo, making them common range finders."
      },
      {
        "id": 27,
        "question": "Landmark measurements typically provide:",
        "options": {
          "A": "Distance or bearing",
          "B": "Battery level",
          "C": "Motor torque",
          "D": "Wheel velocity"
        },
        "answer": "A",
        "explanation": "Sensors observe landmarks to obtain range (distance) or bearing (angle relative to heading)."
      },
      {
        "id": 28,
        "question": "Markov Localization is based on:",
        "options": {
          "A": "Fuzzy Logic",
          "B": "A* Search",
          "C": "Particle Swarm",
          "D": "Bayes Filter"
        },
        "answer": "D",
        "explanation": "Markov Localization is a direct application of the recursive Bayes filter for estimating the robot's position in a known static map."
      },
      {
        "id": 29,
        "question": "Histogram Filter represents belief using:",
        "options": {
          "A": "Matrices only",
          "B": "Landmarks",
          "C": "Grid cells",
          "D": "Jacobians"
        },
        "answer": "C",
        "explanation": "The Histogram Filter partitions the continuous state space into a discrete set of grid cells (bins)."
      },
      {
        "id": 30,
        "question": "In Histogram Filters, the environment is divided into:",
        "options": {
          "A": "Landmark groups",
          "B": "Sensor regions",
          "C": "Discrete cells",
          "D": "Motion commands"
        },
        "answer": "C",
        "explanation": "The space is discretized into discrete grid cells, with each cell representing a potential location."
      },
      {
        "id": 31,
        "question": "In a Histogram Filter, each cell stores:",
        "options": {
          "A": "Wheel velocity",
          "B": "Sensor value",
          "C": "Robot heading",
          "D": "State probability"
        },
        "answer": "D",
        "explanation": "Each cell maintains a single numerical probability value, representing the belief that the robot is inside that specific grid region."
      },
      {
        "id": 32,
        "question": "Prediction in Histogram Filters mainly uses:",
        "options": {
          "A": "Sensor fusion",
          "B": "Landmark map",
          "C": "Measurement model",
          "D": "Motion model"
        },
        "answer": "D",
        "explanation": "Prediction propagates cell probabilities using the motion model and control commands."
      },
      {
        "id": 33,
        "question": "Correction in Histogram Filters mainly uses:",
        "options": {
          "A": "Measurement model",
          "B": "Planning model",
          "C": "Motion model",
          "D": "Control model"
        },
        "answer": "A",
        "explanation": "Correction updates cell probabilities by multiplying them with the likelihood given by the measurement model."
      },
      {
        "id": 34,
        "question": "The accuracy of Non-Parametric Filters depends on:",
        "options": {
          "A": "Wheel diameter",
          "B": "Battery capacity",
          "C": "Available computation",
          "D": "Map size only"
        },
        "answer": "C",
        "explanation": "Unlike parametric filters, non-parametric filters can achieve arbitrary accuracy simply by increasing resolution (e.g. using more cells or particles), which requires more computing power."
      },
      {
        "id": 35,
        "question": "Which statement about Histogram Filters is TRUE?",
        "options": {
          "A": "Belief is represented by particles",
          "B": "Belief is represented by cells",
          "C": "Belief is always Gaussian",
          "D": "Belief uses Jacobians"
        },
        "answer": "B",
        "explanation": "Histogram filters model the probability distribution as a discrete histogram across equal-sized grid cells."
      },
      {
        "id": 36,
        "question": "What is the main difference between Histogram Filter and Particle Filter?",
        "options": {
          "A": "Motion vs measurement",
          "B": "Sensors vs controls",
          "C": "Grid cells vs particles",
          "D": "Mapping vs localization"
        },
        "answer": "C",
        "explanation": "A Histogram filter partitions space into a static grid of cells, while a Particle Filter represents probability mass using dynamic sample points (particles)."
      },
      {
        "id": 37,
        "question": "Which localization method directly applies Bayes Filter on a grid?",
        "options": {
          "A": "Histogram Filter",
          "B": "Particle Filter",
          "C": "Unscented Kalman Filter",
          "D": "Extended Kalman Filter"
        },
        "answer": "A",
        "explanation": "The Histogram filter is a grid-based localization algorithm that applies the Bayes filter update equations directly to grid cells."
      },
      {
        "id": 38,
        "question": "Which statement about observability is correct?",
        "options": {
          "A": "More motion always reduces accuracy",
          "B": "Odometry removes uncertainty",
          "C": "Good measurements improve localization",
          "D": "Symmetry guarantees observability"
        },
        "answer": "C",
        "explanation": "Having distinct sensor measurements directly improves the ability to estimate (observe) the pose accurately."
      },
      {
        "id": 39,
        "question": "Why can localization fail in a symmetric environment?",
        "options": {
          "A": "Motion becomes impossible",
          "B": "Sensors stop working",
          "C": "Landmarks disappear",
          "D": "Multiple poses fit measurements"
        },
        "answer": "D",
        "explanation": "Because a symmetric layout generates identical sensor signatures at different locations, the robot cannot distinguish which location is correct."
      },
      {
        "id": 40,
        "question": "Which topic is most strongly associated with Lecture 8?",
        "options": {
          "A": "Jacobian Matrix",
          "B": "Resampling Wheel",
          "C": "Histogram Filter",
          "D": "Importance Sampling"
        },
        "answer": "C",
        "explanation": "Lecture 8 focuses on the foundations of Localization and introduces Histogram Filters as a grid-based discretization technique. Jacobians are from Lecture 10, while sampling/resampling are from Lecture 9."
      }
    ]
  },
  "9": {
    "id": "9",
    "titleEn": "Lecture 9: Particle Filters & Monte Carlo Localization",
    "titleAr": "المحاضرة 9: مرشحات الجسيمات والتحديد الموضعي بطريقة مونت كارلو",
    "descEn": "Covers non-parametric filters, particle representation, survival of the fittest, prediction and correction steps, importance sampling, resampling, and Monte Carlo Localization (MCL).",
    "descAr": "تغطي المرشحات غير المعلمية، تمثيل الجسيمات، البقاء للأصلح، التنبؤ والتصحيح، أخذ العينات على أساس الأهمية، إعادة أخذ العينات، والتحديد الموضعي بطريقة مونت كارلو (MCL).",
    "questions": [
      {
        "id": 1,
        "question": "What is the main objective of robot localization?",
        "options": {
          "A": "Building a complete map",
          "B": "Improving sensor accuracy",
          "C": "Controlling wheel velocity",
          "D": "Estimating the robot pose"
        },
        "answer": "D",
        "explanation": "Robot localization is the process of estimating the position and orientation (pose) of the robot relative to a known map."
      },
      {
        "id": 2,
        "question": "The robot pose consists of:",
        "options": {
          "A": "Position and orientation",
          "B": "Position and velocity",
          "C": "Velocity and acceleration",
          "D": "Orientation and speed"
        },
        "answer": "A",
        "explanation": "A robot's pose in a 2D space is typically represented by its coordinates (x, y) for position and angle θ for orientation."
      },
      {
        "id": 3,
        "question": "Particle Filter belongs to which category?",
        "options": {
          "A": "Deterministic Filters",
          "B": "Gaussian Filters",
          "C": "Linear Filters",
          "D": "Non-Parametric Filters"
        },
        "answer": "D",
        "explanation": "Particle Filters are non-parametric because they represent probability distributions using a set of discrete samples (particles) rather than fixed mathematical parameters (like mean and covariance)."
      },
      {
        "id": 4,
        "question": "Particle Filters are especially useful for:",
        "options": {
          "A": "Nonlinear non-Gaussian systems",
          "B": "Static deterministic systems",
          "C": "Noise-free environments",
          "D": "Linear Gaussian systems"
        },
        "answer": "A",
        "explanation": "Unlike Kalman Filters, Particle Filters do not assume linear dynamics or Gaussian noise, making them ideal for nonlinear systems with non-Gaussian noise."
      },
      {
        "id": 5,
        "question": "In a Particle Filter, belief is represented by:",
        "options": {
          "A": "A covariance matrix",
          "B": "A Gaussian function",
          "C": "A set of particles",
          "D": "A single state value"
        },
        "answer": "C",
        "explanation": "Belief is represented as a set of particles, where each particle is a hypothesis about the actual state of the robot."
      },
      {
        "id": 6,
        "question": "Each particle represents:",
        "options": {
          "A": "A map feature",
          "B": "A state hypothesis",
          "C": "A sensor reading",
          "D": "A control command"
        },
        "answer": "B",
        "explanation": "Each particle represents a concrete hypothesis of what the robot's current state (pose) might be."
      },
      {
        "id": 7,
        "question": "The term \"survival of the fittest\" means:",
        "options": {
          "A": "Better particles survive",
          "B": "Heavier particles survive",
          "C": "Newer particles survive",
          "D": "Faster particles survive"
        },
        "answer": "A",
        "explanation": "Particles that are highly consistent with the sensor measurements (higher weights) are more likely to be selected during the resampling stage, meaning the 'fitter' hypotheses survive."
      },
      {
        "id": 8,
        "question": "Which step uses the Motion Model?",
        "options": {
          "A": "Correction",
          "B": "Initialization",
          "C": "Resampling",
          "D": "Prediction"
        },
        "answer": "D",
        "explanation": "The prediction step applies the motion model to each particle to project its state forward in time based on the control commands/odometry."
      },
      {
        "id": 9,
        "question": "During Prediction, particle positions are:",
        "options": {
          "A": "Fixed permanently",
          "B": "Updated by motion",
          "C": "Deleted completely",
          "D": "Replaced randomly"
        },
        "answer": "B",
        "explanation": "Each particle is moved individually according to the motion model and control commands, plus some added random noise to simulate uncertainty."
      },
      {
        "id": 10,
        "question": "During Prediction, particle weights are:",
        "options": {
          "A": "Randomly updated",
          "B": "Kept unchanged",
          "C": "Set to zero",
          "D": "Increased equally"
        },
        "answer": "B",
        "explanation": "The prediction step only changes the state positions of the particles; the importance weights remain unchanged until sensor measurements are applied."
      },
      {
        "id": 11,
        "question": "Which step uses sensor measurements?",
        "options": {
          "A": "Prediction",
          "B": "Correction",
          "C": "Initialization",
          "D": "Sampling"
        },
        "answer": "B",
        "explanation": "The Correction step (measurement update) processes sensor data to evaluate the consistency of each particle hypothesis."
      },
      {
        "id": 12,
        "question": "During Correction, particle weights are updated using:",
        "options": {
          "A": "Measurement Model",
          "B": "Velocity Model",
          "C": "Map Resolution",
          "D": "Motion Model"
        },
        "answer": "A",
        "explanation": "The measurement model evaluates the likelihood of receiving the actual sensor reading given each particle state, which directly determines the updated weight."
      },
      {
        "id": 13,
        "question": "During Correction, particle positions are:",
        "options": {
          "A": "Moved randomly",
          "B": "Updated by sensors",
          "C": "Left unchanged",
          "D": "Removed completely"
        },
        "answer": "C",
        "explanation": "In the standard correction step, only the importance weights are updated based on sensor data. The positions/states of the particles remain unchanged until resampling."
      },
      {
        "id": 14,
        "question": "The weight of a particle indicates:",
        "options": {
          "A": "Its sensor size",
          "B": "Its likelihood",
          "C": "Its velocity",
          "D": "Its orientation"
        },
        "answer": "B",
        "explanation": "The particle's weight represents its importance factor, indicating the likelihood that the robot is at that particle's state given the measurements."
      },
      {
        "id": 15,
        "question": "Particles with higher weights are:",
        "options": {
          "A": "More probable",
          "B": "Less probable",
          "C": "Less accurate",
          "D": "More noisy"
        },
        "answer": "A",
        "explanation": "Higher weight means high consistency with sensor measurements, meaning that state hypothesis is more probable."
      },
      {
        "id": 16,
        "question": "Resampling is mainly performed to:",
        "options": {
          "A": "Generate better particles",
          "B": "Reduce sensor noise",
          "C": "Increase map size",
          "D": "Improve robot speed"
        },
        "answer": "A",
        "explanation": "Resampling replaces highly improbable particles with copies of more probable ones, focusing the sample set on regions of high likelihood."
      },
      {
        "id": 17,
        "question": "During Resampling, particles are selected according to:",
        "options": {
          "A": "Their weights",
          "B": "Their age",
          "C": "Their velocity",
          "D": "Their position"
        },
        "answer": "A",
        "explanation": "Particles are drawn with replacement from the current set, where the probability of selecting any particle is proportional to its weight."
      },
      {
        "id": 18,
        "question": "After Resampling, particle weights are typically:",
        "options": {
          "A": "Removed entirely",
          "B": "Doubled directly",
          "C": "Set randomly",
          "D": "Reinitialized equally"
        },
        "answer": "D",
        "explanation": "After resampling, all selected particles represent the new distribution equally, so their weights are reset to a uniform value (1/N)."
      },
      {
        "id": 19,
        "question": "A particle with a high weight is:",
        "options": {
          "A": "Less likely selected",
          "B": "Always removed",
          "C": "Never duplicated",
          "D": "More likely selected"
        },
        "answer": "D",
        "explanation": "Since the selection probability is proportional to the weight, high-weight particles are frequently selected and duplicated."
      },
      {
        "id": 20,
        "question": "What may happen during Resampling?",
        "options": {
          "A": "Sensors are updated",
          "B": "Particles are duplicated",
          "C": "Particles become fixed",
          "D": "Maps are rebuilt"
        },
        "answer": "B",
        "explanation": "High-weight particles are selected multiple times, leading to their duplication, while low-weight particles are discarded."
      },
      {
        "id": 21,
        "question": "Monte Carlo Localization refers to:",
        "options": {
          "A": "Distribution resampling process",
          "B": "Robot mapping method",
          "C": "Sensor calibration process",
          "D": "Motion prediction process"
        },
        "answer": "A",
        "explanation": "Monte Carlo Localization (MCL) uses a particle filter (sampling and resampling a distribution over time) to estimate the robot's pose in a map."
      },
      {
        "id": 22,
        "question": "In MCL, the environment map is generally:",
        "options": {
          "A": "Learned online only",
          "B": "Unknown completely",
          "C": "Known beforehand",
          "D": "Generated randomly"
        },
        "answer": "C",
        "explanation": "Localization algorithms assume that the environment map is already known and provided to the robot beforehand."
      },
      {
        "id": 23,
        "question": "Initially, particles are usually:",
        "options": {
          "A": "Clustered together",
          "B": "Identical states",
          "C": "Fixed at origin",
          "D": "Randomly distributed"
        },
        "answer": "D",
        "explanation": "In global localization (where the robot starts with no pose information), particles are initialized uniformly/randomly across the entire map."
      },
      {
        "id": 24,
        "question": "The denser a region contains particles, the:",
        "options": {
          "A": "Lower its accuracy",
          "B": "Higher its probability",
          "C": "Higher its noise",
          "D": "Lower its probability"
        },
        "answer": "B",
        "explanation": "The particle density in a state-space region represents the probability mass of that region."
      },
      {
        "id": 25,
        "question": "Particle Filters can represent:",
        "options": {
          "A": "Only Gaussian distributions",
          "B": "Only linear systems",
          "C": "Single-state estimates",
          "D": "Complex distributions"
        },
        "answer": "D",
        "explanation": "Unlike Gaussian filters, particle filters can represent arbitrary multi-modal probability distributions (e.g., multiple distinct hypothesis clusters)."
      },
      {
        "id": 26,
        "question": "Which is an advantage of Particle Filters over EKF?",
        "options": {
          "A": "Lower memory usage",
          "B": "Multiple hypotheses",
          "C": "Simpler equations",
          "D": "No measurements needed"
        },
        "answer": "B",
        "explanation": "Particle filters can represent multi-modal beliefs (multiple hypotheses), which allows them to track multiple possible positions when the robot is uncertain."
      },
      {
        "id": 27,
        "question": "Importance weights are computed from:",
        "options": {
          "A": "Particle count",
          "B": "Sensor consistency",
          "C": "Motion commands",
          "D": "Map dimensions"
        },
        "answer": "B",
        "explanation": "Weights are calculated based on sensor consistency, which is how closely a particle's expected sensor reading matches the actual reading."
      },
      {
        "id": 28,
        "question": "Importance Sampling helps ensure that:",
        "options": {
          "A": "Good particles survive",
          "B": "Motion is removed",
          "C": "Maps stay constant",
          "D": "Sensors stay linear"
        },
        "answer": "A",
        "explanation": "Importance sampling selects particles based on weight, ensuring that the fittest state hypotheses survive to the next generation."
      },
      {
        "id": 29,
        "question": "Which sequence correctly describes Particle Filter operation?",
        "options": {
          "A": "Resample → Predict → Correct",
          "B": "Predict → Resample → Correct",
          "C": "Correct → Predict → Resample",
          "D": "Predict → Correct → Resample"
        },
        "answer": "D",
        "explanation": "A standard iteration consists of: 1. Predict (motion update), 2. Correct (measurement update/weighting), 3. Resample (importance selection)."
      },
      {
        "id": 30,
        "question": "As localization improves, particles tend to:",
        "options": {
          "A": "Move randomly",
          "B": "Converge together",
          "C": "Disappear gradually",
          "D": "Spread uniformly"
        },
        "answer": "B",
        "explanation": "As the robot determines its position with high confidence, particles cluster tightly around the true robot pose."
      },
      {
        "id": 31,
        "question": "Which statement about Particle Filters is TRUE?",
        "options": {
          "A": "They assume linear systems",
          "B": "They use Jacobian matrices",
          "C": "They require Gaussian beliefs",
          "D": "They estimate using samples"
        },
        "answer": "D",
        "explanation": "Particle filters are sample-based estimators that represent the belief by a collection of random state samples."
      },
      {
        "id": 32,
        "question": "The main purpose of Resampling is to:",
        "options": {
          "A": "Focus particles on likely states",
          "B": "Remove measurements",
          "C": "Increase robot speed",
          "D": "Reduce map complexity"
        },
        "answer": "A",
        "explanation": "Resampling directs the particle set's computational focus to states that have high probability, eliminating highly unlikely particles."
      },
      {
        "id": 33,
        "question": "Compared to EKF, Particle Filters are better at handling:",
        "options": {
          "A": "Non-Gaussian beliefs",
          "B": "Deterministic systems",
          "C": "Linear models only",
          "D": "Small covariance values"
        },
        "answer": "A",
        "explanation": "Particle filters are highly robust in representing complex, multi-modal, non-Gaussian probability distributions."
      },
      {
        "id": 34,
        "question": "The probability of a particle after sensing is determined by:",
        "options": {
          "A": "Robot velocity",
          "B": "Motion uncertainty",
          "C": "Map resolution",
          "D": "Measurement likelihood"
        },
        "answer": "D",
        "explanation": "Sensing updates importance weights based on the measurement model likelihood function."
      },
      {
        "id": 35,
        "question": "Which Particle Filter step directly uses real sensor readings?",
        "options": {
          "A": "Prediction",
          "B": "Initialization",
          "C": "Correction",
          "D": "Resampling"
        },
        "answer": "C",
        "explanation": "The correction step evaluates particle weights by comparing expected observations (from map) with the actual real-world sensor readings."
      }
    ]
  },
  "10": {
    "id": "10",
    "titleEn": "Lecture 10: Localization & Kalman Filters",
    "titleAr": "المحاضرة 10: التحديد الموضعي ومرشح كالمان",
    "descEn": "Covers the Bayes Filter, motion and measurement models, Gaussian/Parametric models, Kalman Filter (KF), and Extended Kalman Filter (EKF).",
    "descAr": "تغطي مرشح بايز، نماذج الحركة والقياس، التوزيعات الغوسية، مرشح كالمان (KF)، ومرشح كالمان الممتد (EKF).",
    "questions": [
      {
        "id": 1,
        "question": "What is the primary purpose of Localization?",
        "options": {
          "A": "Estimating the robot's state",
          "B": "Processing sensor readings",
          "C": "Building the environment map",
          "D": "Controlling the robot's motion"
        },
        "answer": "A",
        "explanation": "Localization is the process of estimating the robot's position and orientation (pose/state) relative to a known map."
      },
      {
        "id": 2,
        "question": "In Bayes Filtering, the belief represents:",
        "options": {
          "A": "The current control signal",
          "B": "A probability over states",
          "C": "The latest sensor output",
          "D": "The actual robot position"
        },
        "answer": "B",
        "explanation": "Belief represents the robot's internal knowledge about its state, modeled as a probability distribution over the state space."
      },
      {
        "id": 3,
        "question": "Which information is needed to update the belief at time t?",
        "options": {
          "A": "Previous belief and control",
          "B": "Previous belief and map",
          "C": "Control and measurement",
          "D": "Previous belief, control, and measurement"
        },
        "answer": "D",
        "explanation": "Under the Markov assumption, the belief at time t is updated recursively using the previous belief at t-1, the control input u_t, and the measurement z_t."
      },
      {
        "id": 4,
        "question": "The Motion Model is mainly used to:",
        "options": {
          "A": "Building the environment map",
          "B": "Process the latest measurement",
          "C": "Predict the next state",
          "D": "Calculate sensor uncertainty"
        },
        "answer": "C",
        "explanation": "The motion model (state transition probability) predicts the new state of the robot given the previous state and the control command."
      },
      {
        "id": 5,
        "question": "The Measurement Model is used to:",
        "options": {
          "A": "Estimate control commands",
          "B": "Predict future motion",
          "C": "Compute map features",
          "D": "Relate states to observations"
        },
        "answer": "D",
        "explanation": "The measurement model (observation probability) models the likelihood of receiving a sensor reading given the robot's state."
      },
      {
        "id": 6,
        "question": "Why is the Bayes Filter often computationally expensive?",
        "options": {
          "A": "It requires map updates",
          "B": "It ignores uncertainty values",
          "C": "It considers many states",
          "D": "It stores all measurements"
        },
        "answer": "C",
        "explanation": "In continuous or high-dimensional state spaces, calculating the integrals or sums over all possible states in the Bayes filter is extremely demanding."
      },
      {
        "id": 7,
        "question": "Which filter belongs to the Gaussian Filters family?",
        "options": {
          "A": "Occupancy Filter",
          "B": "Extended Kalman Filter",
          "C": "Histogram Filter",
          "D": "Particle Filter"
        },
        "answer": "B",
        "explanation": "The Extended Kalman Filter (EKF) is a Gaussian filter that models beliefs as single multivariate Gaussian distributions."
      },
      {
        "id": 8,
        "question": "Which filter belongs to the Non-Parametric Filters family?",
        "options": {
          "A": "Extended Information Filter",
          "B": "Extended Kalman Filter",
          "C": "Unscented Kalman Filter",
          "D": "Particle Filter"
        },
        "answer": "D",
        "explanation": "Non-parametric filters do not make strong assumptions about the shape of the probability distribution. The Particle Filter represents beliefs with random samples (particles)."
      },
      {
        "id": 9,
        "question": "Observability refers to:",
        "options": {
          "A": "Ability to estimate state",
          "B": "Robot movement accuracy",
          "C": "Sensor operating range",
          "D": "Map representation quality"
        },
        "answer": "A",
        "explanation": "Observability is a measure of how well internal states of a system can be inferred from knowledge of its external outputs (sensor measurements)."
      },
      {
        "id": 10,
        "question": "Kalman Filters assume which type of distribution?",
        "options": {
          "A": "Exponential Distribution",
          "B": "Binary Distribution",
          "C": "Uniform Distribution",
          "D": "Gaussian Distribution"
        },
        "answer": "D",
        "explanation": "Kalman Filters assume that all state variables, noise distributions, and beliefs are modeled as Gaussians."
      },
      {
        "id": 11,
        "question": "A Gaussian distribution is characterized by:",
        "options": {
          "A": "Position and velocity",
          "B": "State and observation",
          "C": "Mean and covariance",
          "D": "Control and measurement"
        },
        "answer": "C",
        "explanation": "A multivariate Gaussian distribution is uniquely defined by its mean vector (center of the distribution) and covariance matrix (uncertainty/correlations)."
      },
      {
        "id": 12,
        "question": "In a Gaussian distribution, μ denotes:",
        "options": {
          "A": "Noise level",
          "B": "State estimate",
          "C": "Variance value",
          "D": "Mean value"
        },
        "answer": "D",
        "explanation": "The symbol μ (mu) represents the mean or expected value of the distribution, which serves as the best estimate of the state."
      },
      {
        "id": 13,
        "question": "In a Gaussian distribution, σ denotes:",
        "options": {
          "A": "Mean estimate",
          "B": "State vector",
          "C": "Sensor accuracy",
          "D": "Standard deviation"
        },
        "answer": "D",
        "explanation": "The symbol σ (sigma) denotes the standard deviation, representing the spread or uncertainty of the distribution."
      },
      {
        "id": 14,
        "question": "In Kalman Filtering, Σ represents:",
        "options": {
          "A": "Control input",
          "B": "Uncertainty measure",
          "C": "Observation model",
          "D": "State estimate"
        },
        "answer": "B",
        "explanation": "The uppercase Sigma (Σ) represents the covariance matrix, which measures the uncertainty of the state variables and correlations between them."
      },
      {
        "id": 15,
        "question": "A Gaussian remains Gaussian after:",
        "options": {
          "A": "Linear transformations",
          "B": "State predictions",
          "C": "Random measurements",
          "D": "Sensor corrections"
        },
        "answer": "A",
        "explanation": "Linear combinations or linear transformations of Gaussian random variables always result in another Gaussian distribution."
      },
      {
        "id": 16,
        "question": "The two main stages of Kalman Filtering are:",
        "options": {
          "A": "Prediction and correction",
          "B": "Sensing and motion",
          "C": "Mapping and planning",
          "D": "Detection and tracking"
        },
        "answer": "A",
        "explanation": "Kalman Filtering operates recursively in two steps: Prediction (using the motion model to estimate the state) and Correction (using sensor measurements to refine the estimate)."
      },
      {
        "id": 17,
        "question": "During Prediction, the filter mainly uses:",
        "options": {
          "A": "Observation data",
          "B": "Map features",
          "C": "Sensor readings",
          "D": "Motion information"
        },
        "answer": "D",
        "explanation": "The Prediction step uses the control commands/odometry (motion info) to shift the Gaussian belief forward in time."
      },
      {
        "id": 18,
        "question": "During Correction, the filter mainly uses:",
        "options": {
          "A": "Sensor measurements",
          "B": "Previous beliefs",
          "C": "Motion commands",
          "D": "State transitions"
        },
        "answer": "A",
        "explanation": "The Correction (or Update) step uses the latest sensor measurements to adjust the predicted belief."
      },
      {
        "id": 19,
        "question": "The Correction step combines:",
        "options": {
          "A": "State and controls",
          "B": "Map and sensors",
          "C": "Prediction and measurement",
          "D": "Motion and mapping"
        },
        "answer": "C",
        "explanation": "The correction step calculates the Kalman gain to blend the predicted state with the new sensor measurement."
      },
      {
        "id": 20,
        "question": "Kalman Filters are optimal for:",
        "options": {
          "A": "Linear deterministic systems",
          "B": "Linear Gaussian systems",
          "C": "Nonlinear Gaussian systems",
          "D": "Nonlinear dynamic systems"
        },
        "answer": "B",
        "explanation": "The standard Kalman Filter is proven to be the optimal estimator if the system dynamics and measurement equations are linear, and the noise is Gaussian."
      },
      {
        "id": 21,
        "question": "Why is the standard KF limited in robotics?",
        "options": {
          "A": "It ignores sensors",
          "B": "Most maps are unknown",
          "C": "It ignores controls",
          "D": "Most systems are nonlinear"
        },
        "answer": "D",
        "explanation": "Most actual robot motion systems (e.g., differential drive) and sensor models (e.g., range-bearing) are highly nonlinear, making standard KF unsuitable."
      },
      {
        "id": 22,
        "question": "Applying a nonlinear function to a Gaussian often produces:",
        "options": {
          "A": "A binary distribution",
          "B": "A uniform distribution",
          "C": "Another Gaussian",
          "D": "A non-Gaussian shape"
        },
        "answer": "D",
        "explanation": "When a Gaussian distribution is passed through a nonlinear function, the resulting probability distribution is warped and no longer has a Gaussian shape."
      },
      {
        "id": 23,
        "question": "The main idea of EKF is to:",
        "options": {
          "A": "Use particle sampling",
          "B": "Approximate nonlinear models",
          "C": "Estimate multiple hypotheses",
          "D": "Remove sensor noise"
        },
        "answer": "B",
        "explanation": "The Extended Kalman Filter (EKF) linearizes the nonlinear dynamics locally, allowing the filter to maintain a Gaussian representation."
      },
      {
        "id": 24,
        "question": "EKF linearization is based on:",
        "options": {
          "A": "Bayes Rule",
          "B": "Matrix Inversion",
          "C": "Taylor Expansion",
          "D": "Fourier Analysis"
        },
        "answer": "C",
        "explanation": "The EKF linearizes nonlinear functions using a first-order Taylor series expansion around the current mean."
      },
      {
        "id": 25,
        "question": "EKF uses which matrix for linearization?",
        "options": {
          "A": "Transition Matrix",
          "B": "Jacobian Matrix",
          "C": "Covariance Matrix",
          "D": "Rotation Matrix"
        },
        "answer": "B",
        "explanation": "The Jacobian Matrix is a matrix of partial derivatives representing the local slope of the nonlinear functions."
      },
      {
        "id": 26,
        "question": "The Jacobian Matrix represents:",
        "options": {
          "A": "Motion covariance",
          "B": "Measurement uncertainty",
          "C": "Local linear behavior",
          "D": "Global state estimate"
        },
        "answer": "C",
        "explanation": "The Jacobian approximates the local linear slope of a multi-variable function at a specific point."
      },
      {
        "id": 27,
        "question": "Jacobians are computed during:",
        "options": {
          "A": "Prediction and correction",
          "B": "Initialization only",
          "C": "Correction only",
          "D": "Prediction only"
        },
        "answer": "A",
        "explanation": "Because the robot state changes, Jacobians must be re-calculated at every time step during both prediction (motion model Jacobian) and correction (measurement model Jacobian)."
      },
      {
        "id": 28,
        "question": "The main difference between KF and EKF is:",
        "options": {
          "A": "EKF removes uncertainty",
          "B": "EKF uses particles",
          "C": "EKF handles nonlinearity",
          "D": "EKF ignores covariance"
        },
        "answer": "C",
        "explanation": "The EKF handles nonlinear motion and measurement equations by linearizing them, whereas standard KF requires them to be strictly linear."
      },
      {
        "id": 29,
        "question": "In KF and EKF, μt represents:",
        "options": {
          "A": "Covariance value",
          "B": "State estimate",
          "C": "Motion command",
          "D": "Sensor reading"
        },
        "answer": "B",
        "explanation": "The vector μ_t represents the mean vector, which is the estimated state of the robot at time t."
      },
      {
        "id": 30,
        "question": "In KF and EKF, Σt represents:",
        "options": {
          "A": "Motion estimate",
          "B": "State uncertainty",
          "C": "Measurement vector",
          "D": "Observation value"
        },
        "answer": "B",
        "explanation": "The covariance matrix Σ_t represents the state uncertainty at time t."
      },
      {
        "id": 31,
        "question": "Which statement about EKF is correct?",
        "options": {
          "A": "It uses local linearization",
          "B": "It avoids Gaussian assumptions",
          "C": "It removes all errors",
          "D": "It is exact for nonlinear systems"
        },
        "answer": "A",
        "explanation": "The EKF is an approximation that uses local first-order linearization to handle nonlinear functions."
      },
      {
        "id": 32,
        "question": "A limitation of KF and EKF is that they:",
        "options": {
          "A": "Need particle samples",
          "B": "Require map knowledge",
          "C": "Ignore measurements",
          "D": "Use only one Gaussian"
        },
        "answer": "D",
        "explanation": "Because KF and EKF use a single Gaussian distribution, they are unimodal and cannot represent multiple hypotheses (e.g., if the robot is completely lost and could be in two different places)."
      }
    ]
  },
  "11": {
    "id": "11",
    "titleEn": "Lecture 11: Occupancy Grid Mapping",
    "titleAr": "المحاضرة 11: خرائط الشبكة المشغولة",
    "descEn": "Covers mapping with known poses, occupancy grids, cell independence, Binary Bayes Filter, log-odds, and sonar sensor models.",
    "descAr": "تغطي بناء الخرائط بوضعيات معروفة، شبكات الإشغال، استقلالية الخلايا، مرشح بايز الثنائي، والنسب اللوغاريتمية، ونماذج السونار.",
    "questions": [
      {
        "id": 1,
        "question": "The primary goal of mapping is to estimate:",
        "options": {
          "A": "Sensor accuracy",
          "B": "Battery level",
          "C": "Robot velocity",
          "D": "Environment map"
        },
        "answer": "D",
        "explanation": "Mapping is the process of generating a spatial representation of the robot's environment based on noisy sensor data. Therefore, the primary goal is to estimate the environment map."
      },
      {
        "id": 2,
        "question": "Mapping with known poses assumes that:",
        "options": {
          "A": "Sensors are disabled",
          "B": "The map is known",
          "C": "Obstacles are moving",
          "D": "Robot poses are known"
        },
        "answer": "D",
        "explanation": "In mapping with known poses, we assume the robot's trajectory (locations over time) is already known, which simplifies the map construction process."
      },
      {
        "id": 3,
        "question": "In occupancy grids, the environment is divided into:",
        "options": {
          "A": "Nodes",
          "B": "Graphs",
          "C": "Cells",
          "D": "Regions"
        },
        "answer": "C",
        "explanation": "Occupancy grid mapping discretizes the continuous environment into a regular grid of small, equal-sized cells."
      },
      {
        "id": 4,
        "question": "Each grid cell is modeled as a:",
        "options": {
          "A": "Continuous variable",
          "B": "Vector",
          "C": "Binary random variable",
          "D": "Integer variable"
        },
        "answer": "C",
        "explanation": "Each cell is modeled as a binary random variable indicating whether it is occupied (1) or free (0)."
      },
      {
        "id": 5,
        "question": "A cell with no information has occupancy probability:",
        "options": {
          "A": "0",
          "B": "0.5",
          "C": "1",
          "D": "0.25"
        },
        "answer": "B",
        "explanation": "Without any measurement information, a cell is equally likely to be occupied or free, which corresponds to an initial probability of p = 0.5."
      },
      {
        "id": 6,
        "question": "The occupancy probability of a certainly occupied cell is:",
        "options": {
          "A": "0",
          "B": "−1",
          "C": "1",
          "D": "0.5"
        },
        "answer": "C",
        "explanation": "A probability of 1 indicates absolute certainty that the cell is occupied."
      },
      {
        "id": 7,
        "question": "Occupancy grid maps are:",
        "options": {
          "A": "Parametric",
          "B": "Dynamic",
          "C": "Non-parametric",
          "D": "Deterministic"
        },
        "answer": "C",
        "explanation": "Occupancy grids are non-parametric because they do not represent obstacles using mathematical shapes (like polygons or lines); they just store individual cell states."
      },
      {
        "id": 8,
        "question": "A major disadvantage of occupancy grids is:",
        "options": {
          "A": "Low accuracy",
          "B": "High memory consumption",
          "C": "Slow localization",
          "D": "Sensor dependence"
        },
        "answer": "B",
        "explanation": "Since the map maintains a grid of cells for the entire environment, it requires a lot of memory, especially in large, detailed, or 3D environments."
      },
      {
        "id": 9,
        "question": "Assumption 1 states that a cell is:",
        "options": {
          "A": "Free or occupied",
          "B": "Partially occupied",
          "C": "Unknown",
          "D": "Dynamic"
        },
        "answer": "A",
        "explanation": "Assumption 1 states that the environment is binary: each cell is either completely free (0) or completely occupied (1)."
      },
      {
        "id": 10,
        "question": "Assumption 2 states that cells are:",
        "options": {
          "A": "Independent",
          "B": "Dynamic",
          "C": "Identical",
          "D": "Correlated"
        },
        "answer": "A",
        "explanation": "Assumption 2 states that the occupancy state of each cell is conditionally independent of all other cells to simplify joint map probability calculation."
      },
      {
        "id": 11,
        "question": "The map probability distribution is computed as the:",
        "options": {
          "A": "Product of cell probabilities",
          "B": "Difference of probabilities",
          "C": "Average of probabilities",
          "D": "Maximum probability"
        },
        "answer": "A",
        "explanation": "Due to the independence assumption, the joint probability of the entire map is computed as the product of the individual grid cell probabilities."
      },
      {
        "id": 12,
        "question": "Which filter is used in occupancy mapping?",
        "options": {
          "A": "Particle Filter",
          "B": "Median Filter",
          "C": "Kalman Filter",
          "D": "Binary Bayes Filter"
        },
        "answer": "D",
        "explanation": "The Binary Bayes Filter is used to estimate the static, binary state (occupied/free) of each cell over time."
      },
      {
        "id": 13,
        "question": "Measurements typically introduce:",
        "options": {
          "A": "Localization",
          "B": "Correlations",
          "C": "Independence",
          "D": "Noise removal"
        },
        "answer": "B",
        "explanation": "A sensor beam passes through multiple cells, which logically correlates their states. Ignoring this correlation is a simplifying assumption made for computation."
      },
      {
        "id": 14,
        "question": "The Binary Bayes Filter assumes the environment is:",
        "options": {
          "A": "Periodic",
          "B": "Static",
          "C": "Dynamic",
          "D": "Unknown"
        },
        "answer": "B",
        "explanation": "The standard binary Bayes filter assumes the state is constant over time, which means the environment is assumed to be static."
      },
      {
        "id": 15,
        "question": "Why is the inverse sensor model used?",
        "options": {
          "A": "Less memory",
          "B": "Faster computation",
          "C": "Forward model is impossible for one cell",
          "D": "Easier localization"
        },
        "answer": "C",
        "explanation": "The forward sensor model predicts a measurement given the map. But a single cell cannot predict a measurement because the measurement depends on many cells. The inverse model specifies cell occupancy given a measurement."
      },
      {
        "id": 16,
        "question": "Occupancy Grid Mapping was introduced by:",
        "options": {
          "A": "Bayes and Kalman",
          "B": "Dijkstra and Hart",
          "C": "Moravec and Elfes",
          "D": "Thrun and Fox"
        },
        "answer": "C",
        "explanation": "Hans Moravec and Alberto Elfes introduced occupancy grid mapping in the mid-1980s for sonar-equipped mobile robots."
      },
      {
        "id": 17,
        "question": "Occupancy Grid Mapping was originally designed for:",
        "options": {
          "A": "IMU",
          "B": "Sonars",
          "C": "Cameras",
          "D": "GPS"
        },
        "answer": "B",
        "explanation": "It was originally designed for wide-beam sonar sensors, which have high angular uncertainty."
      },
      {
        "id": 18,
        "question": "The occupancy update rule is:",
        "options": {
          "A": "Recursive",
          "B": "Iterative",
          "C": "Deterministic",
          "D": "Linear"
        },
        "answer": "A",
        "explanation": "The occupancy update rule is recursive, meaning the current cell probability is updated using the previous probability and the new measurement."
      },
      {
        "id": 19,
        "question": "Log-odds is defined as:",
        "options": {
          "A": "Probability ratio",
          "B": "Logarithm of odds ratio",
          "C": "Inverse probability",
          "D": "Probability sum"
        },
        "answer": "B",
        "explanation": "Log-odds of p is log(p / (1 - p)), which is the natural logarithm of the odds ratio."
      },
      {
        "id": 20,
        "question": "Log-odds representation converts:",
        "options": {
          "A": "Sums into products",
          "B": "Distances into probabilities",
          "C": "Products into sums",
          "D": "Probabilities into distances"
        },
        "answer": "C",
        "explanation": "Taking the logarithm converts multiplication in the Bayes update formula into simple addition, which prevents numerical underflow and speeds up computation."
      },
      {
        "id": 21,
        "question": "In log-odds notation, the prior value for p = 0.5 is:",
        "options": {
          "A": "1",
          "B": "0",
          "C": "−1",
          "D": "0.5"
        },
        "answer": "B",
        "explanation": "log(0.5 / (1 - 0.5)) = log(0.5 / 0.5) = log(1) = 0. A prior log-odds value of 0 represents an unknown state."
      },
      {
        "id": 22,
        "question": "A positive log-odds value indicates:",
        "options": {
          "A": "Occupied cell",
          "B": "Free space",
          "C": "Sensor error",
          "D": "Unknown state"
        },
        "answer": "A",
        "explanation": "A positive log-odds value corresponds to an occupancy probability greater than 0.5, indicating an occupied cell."
      },
      {
        "id": 23,
        "question": "A negative log-odds value indicates:",
        "options": {
          "A": "Occupied cell",
          "B": "Sensor failure",
          "C": "Free cell",
          "D": "Unknown state"
        },
        "answer": "C",
        "explanation": "A negative log-odds value corresponds to an occupancy probability less than 0.5, indicating a free cell."
      },
      {
        "id": 24,
        "question": "In sonar mapping, cells before the measured obstacle are considered:",
        "options": {
          "A": "Unknown",
          "B": "Occupied",
          "C": "Dynamic",
          "D": "Free"
        },
        "answer": "D",
        "explanation": "Since the sonar beam passed through these cells to hit an obstacle at range z, the space between the sensor and the obstacle is assumed to be free."
      },
      {
        "id": 25,
        "question": "In sonar mapping, the cell at measured range z is considered:",
        "options": {
          "A": "Dynamic",
          "B": "Occupied",
          "C": "Unknown",
          "D": "Free"
        },
        "answer": "B",
        "explanation": "The bounce back of the sonar beam at distance z indicates the presence of a reflecting surface, meaning that cell is occupied."
      },
      {
        "id": 26,
        "question": "Cells beyond the detected obstacle are usually:",
        "options": {
          "A": "Unknown",
          "B": "Free",
          "C": "Dynamic",
          "D": "Occupied"
        },
        "answer": "A",
        "explanation": "The sonar beam is blocked by the first obstacle, so we receive no information about the region behind it. These cells remain unknown."
      },
      {
        "id": 27,
        "question": "The occupancy update depends on:",
        "options": {
          "A": "Battery level",
          "B": "Map size",
          "C": "Measured distance and angle deviation",
          "D": "Robot speed"
        },
        "answer": "C",
        "explanation": "The update is calculated based on how far the cell is from the sensor (range) and its angle relative to the center line of the sensor beam (optical axis)."
      },
      {
        "id": 28,
        "question": "The optical axis refers to:",
        "options": {
          "A": "Robot trajectory",
          "B": "Grid boundary",
          "C": "Obstacle edge",
          "D": "Sensor beam centerline"
        },
        "answer": "D",
        "explanation": "The optical axis is the central line of the sensor beam where the signal strength and sensitivity are typically highest."
      },
      {
        "id": 29,
        "question": "The resulting occupancy map stores:",
        "options": {
          "A": "Occupancy probabilities",
          "B": "Velocities",
          "C": "Distances only",
          "D": "Angles"
        },
        "answer": "A",
        "explanation": "The final map stores the posterior occupancy probabilities (or log-odds values) for each grid cell."
      },
      {
        "id": 30,
        "question": "The Maximum Likelihood Map is generated by:",
        "options": {
          "A": "Averaging probabilities",
          "B": "Taking sensor values directly",
          "C": "Applying localization",
          "D": "Thresholding probabilities to 0 or 1"
        },
        "answer": "D",
        "explanation": "To get a binary map, we threshold the continuous probabilities: cells with probability >= 0.5 are set to occupied (1) and < 0.5 to free (0)."
      },
      {
        "id": 31,
        "question": "Occupancy Grid Mapping is also known as:",
        "options": {
          "A": "Landmark mapping",
          "B": "Mapping with known poses",
          "C": "Simultaneous localization",
          "D": "Localization with known map"
        },
        "answer": "B",
        "explanation": "Occupancy Grid Mapping assumes the robot poses are known, hence it is known as 'mapping with known poses'."
      },
      {
        "id": 32,
        "question": "Which assumption is mainly made for computational feasibility?",
        "options": {
          "A": "Dynamic environment",
          "B": "Cell independence",
          "C": "Known map",
          "D": "Perfect sensors"
        },
        "answer": "B",
        "explanation": "Assuming grid cells are mutually independent makes updates extremely fast since we can update each cell separately."
      },
      {
        "id": 33,
        "question": "A cell occupancy probability greater than 0.5 indicates:",
        "options": {
          "A": "Robot position",
          "B": "Unknown space",
          "C": "Free space",
          "D": "Occupied space"
        },
        "answer": "D",
        "explanation": "A probability above 0.5 means it is more likely than not that there is an obstacle in that cell."
      },
      {
        "id": 34,
        "question": "A cell occupancy probability less than 0.5 indicates:",
        "options": {
          "A": "Unknown space",
          "B": "Sensor failure",
          "C": "Free space",
          "D": "Occupied space"
        },
        "answer": "C",
        "explanation": "A probability below 0.5 means the cell is more likely to be free space."
      },
      {
        "id": 35,
        "question": "The occupancy grid representation is:",
        "options": {
          "A": "Hybrid",
          "B": "Continuous",
          "C": "Discrete",
          "D": "Hierarchical"
        },
        "answer": "C",
        "explanation": "The continuous environment is represented as discrete grid cells, making the representation discrete."
      }
    ]
  },
  "exam": {
    "id": "exam",
    "titleEn": "Midterm & Final Exams",
    "titleAr": "امتحانات نصف ونهاية الفصل",
    "descEn": "Practice questions compiled from Midterm and Final exams covering sensors, actuators, probabilistic models, Bayes filters, Kalman filters, and Particle filters.",
    "descAr": "أسئلة مجمعة من امتحانات نصف الفصل والامتحانات النهائية تغطي المستشعرات، المشغلات، النماذج الاحتمالية، مرشح بايز، كالمان، والجسيمات.",
    "questions": [
      {
        "id": 1,
        "question": "Which sensor is commonly used to detect the presence or absence of an object?",
        "options": {
          "A": "Gyroscope",
          "B": "Accelerometer",
          "C": "GPS",
          "D": "Proximity"
        },
        "answer": "D",
        "explanation": "A proximity sensor detects the presence or absence of nearby objects within a designated range without any physical contact."
      },
      {
        "id": 2,
        "question": "Which components are compared to the functioning of a human body like muscles?",
        "options": {
          "A": "Sensors",
          "B": "Programs",
          "C": "Controllers",
          "D": "Actuators"
        },
        "answer": "D",
        "explanation": "Actuators provide the movement and physical action of the robot (such as moving limbs or wheels), which is analogous to muscles in the human body."
      },
      {
        "id": 3,
        "question": "Which sensors measure values internally to the robot system?",
        "options": {
          "A": "Exteroceptive",
          "B": "Passive",
          "C": "Active",
          "D": "Proprioceptive"
        },
        "answer": "D",
        "explanation": "Proprioceptive sensors measure values internal to the robot (e.g., motor speed, joint angle, battery voltage), whereas exteroceptive sensors observe the external environment."
      },
      {
        "id": 4,
        "question": "Which sensors emit their own energy and measure the reaction?",
        "options": {
          "A": "Proprioceptive",
          "B": "Active",
          "C": "Exteroceptive",
          "D": "Passive"
        },
        "answer": "B",
        "explanation": "Active sensors (like ultrasonic or laser rangefinders) emit energy (sound/light waves) into the environment and measure the response, while passive sensors (like cameras) measure ambient energy."
      },
      {
        "id": 5,
        "question": "Sensor resolution is:",
        "options": {
          "A": "The frequency of readings",
          "B": "The minimum difference between two measurement values",
          "C": "The maximum measurement value",
          "D": "The ratio of output change to input change"
        },
        "answer": "B",
        "explanation": "Sensor resolution is the smallest change in the physical quantity being measured that produces a detectable change in the output signal."
      },
      {
        "id": 6,
        "question": "What term represents the speed with which a sensor can provide a stream of readings?",
        "options": {
          "A": "Resolution",
          "B": "Frequency",
          "C": "Range",
          "D": "Linearity"
        },
        "answer": "B",
        "explanation": "Frequency (or sampling rate) is the number of sensor measurements/readings produced per second, representing the speed of data streaming."
      },
      {
        "id": 7,
        "question": "What term describes the ratio of output change to input change?",
        "options": {
          "A": "Bandwidth",
          "B": "Sensitivity",
          "C": "Dynamic range",
          "D": "Accuracy"
        },
        "answer": "B",
        "explanation": "Sensitivity of a sensor represents how much the sensor output changes when the input physical quantity changes (output change divided by input change)."
      },
      {
        "id": 8,
        "question": "What term describes the difference between the sensor’s output and the true value?",
        "options": {
          "A": "Bandwidth",
          "B": "Sensitivity",
          "C": "Dynamic range",
          "D": "Accuracy"
        },
        "answer": "D",
        "explanation": "Accuracy refers to how close the sensor measurements are to the actual true physical values. Sensor error represents the difference, and higher accuracy means lower error."
      },
      {
        "id": 9,
        "question": "Robot wheels optical encoders are:",
        "options": {
          "A": "Exteroceptive active sensors",
          "B": "Exteroceptive passive sensors",
          "C": "Proprioceptive active sensors",
          "D": "Proprioceptive passive sensors"
        },
        "answer": "D",
        "explanation": "Encoders measure internal wheel rotation (proprioceptive) and do not actively emit energy to measure external environment responses (passive)."
      },
      {
        "id": 10,
        "question": "Which sensors are used to determine the robot's orientation and inclination?",
        "options": {
          "A": "Heading",
          "B": "Encoders",
          "C": "Tactile",
          "D": "Range"
        },
        "answer": "A",
        "explanation": "Heading sensors (like compasses or gyroscopes) are used to measure the robot's absolute or relative orientation and angular inclination."
      },
      {
        "id": 11,
        "question": "Electrical motors convert electrical energy into:",
        "options": {
          "A": "Mechanical energy",
          "B": "Thermal energy",
          "C": "Chemical energy",
          "D": "Gravitational energy"
        },
        "answer": "A",
        "explanation": "Electric motors utilize magnetic fields and electric currents to convert electrical power into mechanical torque and motion."
      },
      {
        "id": 12,
        "question": "Which motor requires a dedicated control circuit?",
        "options": {
          "A": "DC",
          "B": "Linear",
          "C": "Stepper",
          "D": "Servo"
        },
        "answer": "C",
        "explanation": "Stepper motors require a driver or dedicated control circuit to sequentially energize the electromagnets in order to rotate the shaft in discrete steps."
      },
      {
        "id": 13,
        "question": "Which motor is given an angle to proceed to, as opposed to a speed or direction?",
        "options": {
          "A": "Linear",
          "B": "Servo",
          "C": "DC",
          "D": "Stepper"
        },
        "answer": "B",
        "explanation": "Servo motors accept a target angular command (often via PWM width) and use an internal closed-loop feedback controller to drive the shaft to that precise position."
      },
      {
        "id": 14,
        "question": "If X and Y are independent, then for all x, y P(x,y) =",
        "options": {
          "A": "P(y) / P(x)",
          "B": "P(x) * P(y)",
          "C": "P(x) / P(y)",
          "D": "P(x) + P(y)"
        },
        "answer": "B",
        "explanation": "By definition in probability theory, two random variables X and Y are independent if and only if their joint probability P(x, y) equals the product of their marginal probabilities P(x) * P(y)."
      },
      {
        "id": 15,
        "question": "Given that sound speed in air is 340 m/s. If the time of flight of an ultrasonic pulse is 2 seconds, the distance to the nearest object is:",
        "options": {
          "A": "170 meters",
          "B": "340 meters",
          "C": "680 meters",
          "D": "85 meters"
        },
        "answer": "B",
        "explanation": "The Time of Flight (ToF) measures the round-trip time. Using the formula: distance = (speed * time) / 2 = (340 m/s * 2 s) / 2 = 340 meters."
      },
      {
        "id": 16,
        "question": "The first step in Bayes Filter uses the robot's:",
        "options": {
          "A": "Electrical Model",
          "B": "Sensor Model",
          "C": "Motion Model",
          "D": "Control Model"
        },
        "answer": "C",
        "explanation": "The first step in a Bayes Filter is the prediction step, which computes a prior belief based on the robot's motion model and the latest control action."
      },
      {
        "id": 17,
        "question": "The Particle Filter is a:",
        "options": {
          "A": "Non-parametric implementation of Bayes Filter",
          "B": "Gaussian implementation of Bayes Filter",
          "C": "Uniform implementation of Bayes Filter",
          "D": "Parametric implementation of Bayes Filter"
        },
        "answer": "A",
        "explanation": "Particle Filters approximate the belief using a finite set of random samples (particles) rather than mathematical functions with fixed parameters, making them non-parametric filters."
      },
      {
        "id": 18,
        "question": "The Kalman Filter is a:",
        "options": {
          "A": "Non-parametric implementation of Bayes Filter",
          "B": "Parametric implementation of Bayes Filter",
          "C": "Uniform implementation of Bayes Filter",
          "D": "Gaussian implementation of Bayes Filter"
        },
        "answer": "D",
        "explanation": "The Kalman Filter is a parametric Bayes filter that represents the state belief with a Gaussian distribution characterized by a mean and covariance."
      },
      {
        "id": 19,
        "question": "The Particle Filter represents belief by:",
        "options": {
          "A": "Random Samples",
          "B": "Gaussian Distribution",
          "C": "Linearization",
          "D": "Histograms"
        },
        "answer": "A",
        "explanation": "In a Particle Filter, the posterior probability distribution (belief) is represented by a set of random samples (particles) drawn from the state space."
      },
      {
        "id": 20,
        "question": "In robotics, actions are never carried out with:",
        "options": {
          "A": "Absolute Certainty",
          "B": "Probability",
          "C": "Observation",
          "D": "Motion"
        },
        "answer": "A",
        "explanation": "Because of motor noise, wheel slippage, friction, and unknown environmental disturbances, robotic actions are never carried out with absolute certainty."
      }
    ]
  }
};
