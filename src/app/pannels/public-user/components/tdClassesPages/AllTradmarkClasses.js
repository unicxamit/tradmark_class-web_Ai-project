import React from "react";
import { publicUser } from "../../../../../globals/route-names";
// import { Link } from "lucide-react";
import classesData from "../tdClassesPages/tradmarkClassesDynamicDataList";
import tdClass01 from "../tdClassImages/tdclass02.png";
import { Link } from "react-router-dom";
import "../tdClassCss/classList.css";
const AllTradmarkClasses = () => {
  return (
    <div>
      <>
        <div>
          <main className="main">
            <section className="card-area ">
              {classesData.map((cls, index) => {
                const colorClasses = ["city"];
                const colorClass = colorClasses[index % colorClasses.length];
                const description = "Chemicals used in industry.";

                return (
                  <div className="card" key={cls.id}>
                    <div className="flip-card">
                      <div className="flip-card__container">
                        <div className="card-front">
                          <div
                            className={`card-front__tp card-front__tp--${colorClass}`}
                          >
                            <div className="TradmarkClassIcons">
                              <img
                                src={cls?.icon1}
                                alt="class01Icons"
                                className="tdIcons"
                              />
                            </div>
                            <h2 className="card-front__heading">{cls.title}</h2>
                          </div>
                          <div className="card-front__bt">
                            <p
                              className={`card-front__text-view card-front__text-view--${colorClass}`}
                            >
                              View me
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="inside-page">
                      <div className="inside-page__container">
                        <h6
                          className={`inside-page__heading inside-page__heading--${colorClass}`}
                        >
                          Explore {cls.title}
                        </h6>
                        <p className="inside-page__text">{description}</p>
                        <Link
                          to={`${publicUser?.tdclasses?.TdClass01}/${cls.id}`}
                          className={`inside-page__btn inside-page__btn--${colorClass}`}
                        >
                          View deals
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </section>
          </main>
        </div>
      </>
    </div>
  );
};

export default AllTradmarkClasses;
