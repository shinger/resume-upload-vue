<template>
  <main>
    <el-row :gutter="10">
      <el-col :xs="12" :sm="14" :md="10" :lg="10" :xl="12">
        <div class="left">
          <el-col>
            <div class="title">
              <p>Finish!</p>
              <p>Upload your resume</p>
            </div>
          </el-col>
          <el-col>
            <div class="caption">
              <p>
                Upload your resume, the platform will help you parse and optimize,
                you can also skip this step
              </p>
            </div>
          </el-col>
          <el-col>
            <div class="figure">
              <img src="@/assets/figure.png" alt="" />
            </div>
          </el-col>
        </div>
      </el-col>
      <el-col :xs="12" :sm="10" :md="14" :lg="14" :xl="12">
        <div class="upload-card">
          <p class="upload-title">Upload file</p>
          <div
            class="upload-input"
            :class="{ 'drag-over': isDragging }"
            @click="uploadFile"
            @drop.prevent="dropFile"
            @dragover.prevent="isDragging = true"
            @dragleave="isDragging = false"
          >
            <div class="detail">
              <svg
                class="upload-icon"
                width="58"
                height="39"
                viewBox="0 0 58 39"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M46.7625 14.7225C45.1192 6.31312 37.7967 0 29 0C22.0158 0 15.95 3.9975 12.9292 9.8475C5.655 10.6275 0 16.8431 0 24.375C0 32.4431 6.50083 39 14.5 39H45.9167C52.5867 39 58 33.54 58 26.8125C58 20.3775 53.0458 15.1613 46.7625 14.7225ZM45.9167 34.125H14.5C9.15917 34.125 4.83333 29.7619 4.83333 24.375C4.83333 19.3781 8.53083 15.21 13.4367 14.6981L16.0225 14.43L17.2308 12.1144C19.5267 7.65375 24.0217 4.875 29 4.875C35.3317 4.875 40.7933 9.40875 42.0258 15.6731L42.7508 19.3294L46.4483 19.5975C50.2183 19.8412 53.1667 23.0344 53.1667 26.8125C53.1667 30.8344 49.9042 34.125 45.9167 34.125ZM19.3333 21.9375H25.4958V29.25H32.5042V21.9375H38.6667L29 12.1875L19.3333 21.9375Z"
                  fill="#1849D6"
                  style="
                    fill: #1849d6;
                    fill: color(display-p3 0.0941 0.2863 0.8392);
                    fill-opacity: 1;
                  "
                />
              </svg>
              <p class="upload-caption" v-show="!fileName">
                Drag your resume file to this area, or click on the area to
                select the appropriate file to upload
              </p>
              <p class="upload-caption" v-show="fileName">
                {{ fileName }}
              </p>
            </div>
            <input
              type="file"
              ref="file-input"
              @change="fileSelected"
              style="display: none"
            />
          </div>
          <div class="button-group">
            <button style="background: #75acff">Last Step</button>
            <button style="background: #1b5aff">Finsh</button>
          </div>
          <div class="bar-wrapper">
            <div class="bar">
              <li class="circle" style="">3</li>
              <li
                class="circle"
                style="margin-right: calc(var(--unit-vw) * 100)"
              >
                <svg
                  width="10"
                  height="8"
                  viewBox="0 0 10 8"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8.49373 0.258435C8.83831 -0.0861451 9.39698 -0.0861451 9.74156 0.258435C10.0861 0.603015 10.0861 1.16169 9.74156 1.50627L4.44745 6.80039C4.10287 7.14497 3.54419 7.14497 3.19961 6.80039L0.258435 3.85921C-0.0861451 3.51463 -0.0861451 2.95596 0.258435 2.61138C0.603015 2.2668 1.16169 2.2668 1.50627 2.61138L3.82353 4.92863L8.49373 0.258435Z"
                    fill="#2A4CFE"
                    style="
                      fill: #2a4cfe;
                      fill: color(display-p3 0.1647 0.298 0.9961);
                      fill-opacity: 1;
                    "
                  />
                </svg>
              </li>
              <li
                class="circle"
                style="margin-right: calc(var(--unit-vw) * 100)"
              >
                <svg
                  width="10"
                  height="8"
                  viewBox="0 0 10 8"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8.49373 0.258435C8.83831 -0.0861451 9.39698 -0.0861451 9.74156 0.258435C10.0861 0.603015 10.0861 1.16169 9.74156 1.50627L4.44745 6.80039C4.10287 7.14497 3.54419 7.14497 3.19961 6.80039L0.258435 3.85921C-0.0861451 3.51463 -0.0861451 2.95596 0.258435 2.61138C0.603015 2.2668 1.16169 2.2668 1.50627 2.61138L3.82353 4.92863L8.49373 0.258435Z"
                    fill="#2A4CFE"
                    style="
                      fill: #2a4cfe;
                      fill: color(display-p3 0.1647 0.298 0.9961);
                      fill-opacity: 1;
                    "
                  />
                </svg>
              </li>
            </div>
            <div class="grey-bar"></div>
          </div>
        </div>
      </el-col>
    </el-row>
  </main>
</template>

<script>
export default {};
</script>

<style>
main {
  width: 100vw;
  height: 100vh;
  padding: calc(var(--unit-vh) * 124) calc(var(--unit-vw) * 102);
  padding: calc(var(--unit-vw) * 102) calc(var(--unit-vh) * 124);
  display: flex;
  position: relative;
  align-items: center;
}

.left {
  width: 100%;
}

.title {
  /* position: absolute; */
  /* top: calc(var(--unit-vh) * 124);
  left: calc(var(--unit-vw) * 102); */
  /* width: calc(var(--unit-vw) * 394); */
  height: calc(var(--unit-vh) * 110);
  font-family: Inter;
  font-weight: 400;
  font-size: calc(var(--unit-vw) * 40);
  line-height: calc(var(--unit-vh) * 55);
  vertical-align: middle;
  text-transform: capitalize;
}

.caption {
  /* position: absolute; */
  width: calc(var(--unit-vw) * 696);
  height: calc(var(--unit-vh) * 70);
  top: calc(var(--unit-vh) * 254);
  left: calc(var(--unit-vw) * 102);
  opacity: 1;
  font-family: Inter;
  font-weight: 400;
  font-size: calc(var(--unit-vw) * 20);
  vertical-align: middle;
  color: #a5a5a5;
}

.figure {
  width: calc(var(--unit-vw) * 763);
  height: calc(var(--unit-vh) * 569);
}

.figure-mobile {
  display: none;
}

.upload-card {
  padding: calc(var(--unit-vw) * 30) calc(var(--unit-vh) * 129);
  /* width: calc(var(--unit-vw) * 943); */
  height: calc(var(--unit-vh) * 922);
  background: #fff;
  border-radius: calc(var(--unit-vw) * 32);
  box-shadow: 0px 2px 20px 0px #13437026;
}

.upload-title {
  width: calc(var(--unit-vw) * 214);
  height: calc(var(--unit-vh) * 35);
  font-family: Inter;
  font-weight: 500;
  font-size: calc(var(--unit-vw) * 36);
  line-height: calc(var(--unit-vh) * 35);
  vertical-align: middle;
  text-transform: capitalize;
  color: #060326;
}

.upload-input {
  margin-top: calc(var(--unit-vh) * 53);
  /* width: calc(var(--unit-vw) * 685); */
  height: calc(var(--unit-vh) * 420);
  border-radius: calc(var(--unit-vw) * 15);
  border: calc(var(--unit-vw) * 1) dashed #0538bb;
  background: #f2faff;
  display: flex;
  justify-content: center;
  align-items: center;
}

.drag-over {
  border-color: #1c4cc3;
  background: #c6d8e4;
}

.upload-input:hover {
  cursor: pointer;
}

.detail {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
}

.upload-caption {
  margin-top: calc(var(--unit-vh) * 23);
  /* width: calc(var(--unit-vw) * 499); */
  height: calc(var(--unit-vh) * 64);
  font-family: Inter;
  font-weight: 400;
  font-size: calc(var(--unit-vw) * 16);
  line-height: calc(var(--unit-vh) * 32);
  vertical-align: middle;
  text-align: center;
  color: #a5a5a5;
}

.button-group {
  margin-top: calc(var(--unit-vh) * 98);
  display: flex;
  align-items: center;
  justify-content: space-around;
}

.bar-wrapper {
  display: flex;
  justify-content: center;
}

.bar {
  margin-top: calc(var(--unit-vh) * 115);
  width: calc(var(--unit-vw) * 299);
  height: calc(var(--unit-vh) * 4);
  background: #85a7ff;
  display: flex;
  flex-direction: row-reverse;
}

.circle {
  width: calc(var(--unit-vw) * 26);
  height: calc(var(--unit-vh) * 26);
  transform: translateY(-50%);
  background: #85a7ff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: calc(var(--unit-vw) * 11);
  line-height: calc(var(--unit-vh) * 26);
}

.grey-bar {
  margin-top: calc(var(--unit-vh) * 115);
  width: calc(var(--unit-vw) * 44);
  height: calc(var(--unit-vh) * 4);
  background: #d9d9d9;
}

@media (max-width: 800px) {
  main {
    padding: calc(var(--unit-vw) * 30) calc(var(--unit-vh) * 40);
    flex-direction: column;
  }
  .caption {
    width: 100%;
  }
  .figure {
    position: absolute;
    bottom: 0;
    display: none;
  }
  .figure-mobile {
    display: block;
  }
  .upload-card {
    height: calc(var(--unit-vh) * 622);
  }
  .button-group {
    margin-top: calc(var(--unit-vh) * 28);
  }
}
</style>
