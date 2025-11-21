import React from 'react';
import "./Dashboard.css"
import MyLineChart from '../../charts/MyLineChart';

const DashBoard = () => {
    return (
        <div className='dashboard_parent_div'>
            <p className='dasboard_heading'>Dashboard</p>
            <div className='dashboard_state_parent_div'>
                <div className='dashboard_state_div'>
                    <div className='dashboard_state_inner_div'>
                        <div className='dashboard_state_inner_right_div'>
                            <p>Total Orders</p>
                            <p>248</p>
                            <p>from yesterday</p>
                        </div>
                        <img src=''></img>
                    </div>
                </div>
                <div className='dashboard_state_div'>
                    <div className='dashboard_state_inner_div'>
                        <div className='dashboard_state_inner_right_div'>
                            <p>Total Revenue</p>
                            <p>48,000</p>
                            <p>from yesterday</p>
                        </div>
                    </div>
                </div>
                <div className='dashboard_state_div'>
                    <div className='dashboard_state_inner_div'>
                        <div className='dashboard_state_inner_right_div'>
                            <p>Pending Orders</p>
                            <p>248</p>
                        </div>
                    </div>
                </div>
                <div className='dashboard_state_div'>
                    <div className='dashboard_state_inner_div'>
                        <div className='dashboard_state_inner_right_div'>
                            <p>completed Orders</p>
                            <p>248</p>
                        </div>
                    </div>
                </div>

            </div>
            <div className='dashboard_charts_parent_div'>
                {/* style={{ width: "45%", height: "75%" }} */}
                <div className='dashboard_line_chart_div'>
                    <p className='dashboard_line_chart_heading'>Hourly Sales</p>
                    <div style={{ width: "100%", height: "90%" }}>
                        <MyLineChart />
                    </div>

                </div>
                <div className='dashboard_line_chart_div'>
                    <p className='dashboard_line_chart_heading'>Hourly Sales</p>
                    <MyLineChart />
                </div>


            </div>
            <div className='dashboard_recent_activity_parent_div'>

            </div>

        </div>

    );
};

export default DashBoard;