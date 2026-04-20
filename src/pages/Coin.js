import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Header from "../Components/Common/Header";
import Loader from "../Components/Common/Loader";
import { coinObject } from "../functions/convertObject";
import List from "../Components/Dashboard/List";
import CoinInfo from "../Components/Coin/CoinInfo";
import { getCoinData } from "../functions/getCoinData";
import { getCoinPrices } from "../functions/getCoinPrices";
import LineChart from "../Components/Coin/LineChart";
import SelectDays from "../Components/Coin/SelectDays";
import { settingChartData } from "../functions/settingChartData";
import PriceType from "../Components/Coin/PriceType";

const Coin = () => {
  const { id } = useParams();
  const [isLoading, setIsLoading] = useState(true);
  const [coinData, setCoinData] = useState();
  const [days, setDays] = useState(30);
  const [chartData, setChartData] = useState({});
  const [priceType, setPriceType] = useState("prices");

  useEffect(() => {
    if (id) {
      getData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // fetching 100 coins data
  async function getData() {
    try {
      const data = await getCoinData(id);
      if (data) {
        coinObject(setCoinData, data);
        const prices = await getCoinPrices(id, days, priceType);
        if (prices.length > 0) {
          // to set the chart data
          settingChartData(setChartData, prices);
        }
      }
    } catch (error) {
      console.error("Failed to fetch coin data:", error);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleDaysChange(e) {
    setIsLoading(true);
    setDays(e.target.value);
    try {
      const prices = await getCoinPrices(id, e.target.value, priceType);
      if (prices.length > 0) {
        settingChartData(setChartData, prices);
      }
    } catch (error) {
      console.error("Failed to fetch coin prices:", error);
    } finally {
      setIsLoading(false);
    }
  }

  const handlePriceTypeChange = async (event, newType) => {
    setIsLoading(true);
    setPriceType(newType);
    try {
      const prices = await getCoinPrices(id, days, newType);
      if (prices.length > 0) {
        settingChartData(setChartData, prices);
      }
    } catch (error) {
      console.error("Failed to fetch coin prices:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <Header />
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <div className="wrapper" style={{ padding: "0rem 1rem" }}>
            <List coin={coinData} />
          </div>
          <div className="wrapper">
            <SelectDays days={days} handleDaysChange={handleDaysChange} />
            <PriceType
              priceType={priceType}
              handlePriceTypeChange={handlePriceTypeChange}
            />
            <LineChart chartData={chartData} priceType={priceType} />
          </div>
          <CoinInfo heading={coinData.name} desc={coinData.desc} />
        </>
      )}
    </div>
  );
};

export default Coin;
