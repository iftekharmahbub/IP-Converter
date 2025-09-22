import { useState } from "react";

import { RiResetLeftFill } from "react-icons/ri";
export default function Converter() {
    const [mode, setMode] = useState("dec-ip-to-bin");
    const [input, setInput] = useState("");
    const [output, setOutput] = useState("");

    const handleConvert = () => {
        try {
            let result = "";
            switch (mode) {
                case "dec-ip-to-bin":
                    result = decIpToBin(input);
                    break;
                case "bin-ip-to-dec":
                    result = binIpToDec(input);
                    break;
                case "mac-bin-to-hex":
                    result = macBinToHex(input);
                    break;
                case "mac-hex-to-bin":
                    result = macHexToBin(input);
                    break;
                default:
                    result = "Invalid mode";
            }
            setOutput(result);
        } catch {
            setOutput("❌ Invalid input");
        }
    };

    // IP Conversions
    const decIpToBin = (ip) => {
        const octets = ip.split(".");
        if (octets.length !== 4) throw new Error();
        return octets
            .map((o) => {
                const num = parseInt(o, 10);
                if (num < 0 || num > 255) throw new Error();
                return num.toString(2).padStart(8, "0");
            })
            .join(".");
    };

    const binIpToDec = (ip) => {
        const octets = ip.split(".");
        if (octets.length !== 4) throw new Error();
        return octets
            .map((o) => {
                const num = parseInt(o, 2);
                if (num < 0 || num > 255 || isNaN(num)) throw new Error();
                return num.toString(10);
            })
            .join(".");
    };


    const macBinToHex = (mac) => {
        const parts = mac.split(/[:\-]/);
        if (parts.length % 2 !== 0) throw new Error(); // must be even (2 nibbles per byte)

        // convert each 4-bit nibble into hex
        const hexNibbles = parts.map((p) => {
            if (p.length !== 4) throw new Error(); // enforce 4 bits
            const num = parseInt(p, 2);
            if (isNaN(num)) throw new Error();
            return num.toString(16).toUpperCase();
        });

        // group every 2 nibbles into 1 hex byte
        const hexBytes = [];
        for (let i = 0; i < hexNibbles.length; i += 2) {
            hexBytes.push(hexNibbles[i] + hexNibbles[i + 1]);
        }

        return hexBytes.join(":");
    };


    const macHexToBin = (mac) => {
        const parts = mac.split(/[:\-]/);
        if (parts.length < 1) throw new Error();

        return parts
            .map((p) => {
                if (p.length !== 2) throw new Error(); // must be 2 hex chars
                return p
                    .split("") // split into 2 hex digits
                    .map((nibble) =>
                        parseInt(nibble, 16).toString(2).padStart(4, "0")
                    )
                    .join(":"); // join the 2 nibbles with ":"
            })
            .join(":");
    };


    const getPlaceholder = () => {
        switch (mode) {
            case "dec-ip-to-bin":
                return "Enter Decimal IP (e.g. 192.168.1.1)";
            case "bin-ip-to-dec":
                return "Enter Binary IP (e.g. 11000000.10101000.00000001.00000001)";
            case "mac-bin-to-hex":
                return "Enter MAC in Binary (e.g. 1010:1010:1111:0000:...)";
            case "mac-hex-to-bin":
                return "Enter MAC in Hex (e.g. AA:F0:33:55:FF:00)";
            default:
                return "Enter value";
        }
    };

    const handleReset = () => {
        setMode("dec-ip-to-bin");
        setInput("");
        setOutput("");
    };



    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
            <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-lg h-[500px] flex flex-col">
                
                {/* Header */}
                <h1 className="text-2xl font-bold mb-4 text-center">
                    IP & MAC Converter
                </h1>

                {/* Mode Selection */}
                <div className="selection mt-5">
                    <p className="text-gray-600 mb-2 text-lg">
                        Select Any Mode
                    </p>
                    <select
                        onChange={(e) => {
                            setMode(e.target.value);
                            setInput("");   // reset input
                            setOutput("");  // reset output
                        }}
                        value={mode}
                        className="w-full cursor-pointer text-lg border rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    >
                        <option value="dec-ip-to-bin">Decimal IP → Binary IP</option>
                        <option value="bin-ip-to-dec">Binary IP → Decimal IP</option>
                        <option value="mac-bin-to-hex">MAC Binary → Hexadecimal</option>
                        <option value="mac-hex-to-bin">MAC Hexadecimal → Binary</option>
                    </select>
                </div>

                {/* Input Field */}
                <div className="inputField mb-4">
                    <p className="text-gray-600 mb-2 text-lg">
                        {
                            mode === "dec-ip-to-bin"
                                ? "Enter Decimal IP Address"
                                : mode === "bin-ip-to-dec"
                                    ? "Enter Binary IP Address"
                                    : mode === "mac-bin-to-hex"
                                        ? "Enter MAC Binary"
                                        : mode === "mac-hex-to-bin"
                                            ? "Enter MAC Hexadecimal"
                                            : ""
                        }
                    </p>
                    <input
                        type="text"
                        placeholder={
                            getPlaceholder()
                        }
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        className="w-full border rounded-lg px-3 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                {/* Convert Button */}
                <div className="convertButton mb-4">
                    <button
                        onClick={handleConvert}
                        className="w-full bg-blue-500 text-white py-3 text-lg font-medium cursor-pointer rounded-lg hover:bg-blue-600 transition"
                    >
                        Convert
                    </button>
                </div>
                {/* Reset Button */}

                <div className="resetButton text-center mb-2">
                    {(output || input) && (
                        <button
                            onClick={handleReset}
                            className=" text-black/70 hover:cursor-pointer hover:text-black transition text-2xl flex items-center gap-2 mx-auto"
                        >
                            <RiResetLeftFill />
                        </button>
                    )}
                </div>

                {/* Output Field */}
                <div className="outputField h-[100px] bg-[#e7ecef] rounded-lg ">
                    
                        <div className="mt-2 mb- p-3 text-center font-mono font-medium text-xl overflow-auto">
                            {output}
                        </div>
                    
                </div>
               

               

            </div>
        </div>
    );
}
