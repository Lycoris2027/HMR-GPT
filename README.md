# HMR-GPT

**Agentic Human Motion Refinement from Monocular Videos**

Jiachen Zeng\*, Jingcheng Zheng\*, Linxin Zhang\*, Dinglong Fang, Xiao-Xiao Long†  
Nanjing University · \* Equal contribution · † Corresponding author

[**Read the paper (PDF)**](./HMR-GPT.pdf) · [**Download the demo (MP4)**](https://github.com/Lycoris2027/HMR-GPT/raw/refs/heads/main/demo.mp4)

HMR-GPT compares an estimated 3D motion with the original video. It identifies where a pose, trajectory or contact diverges from the footage, tests candidate corrections and checks them against held-out frames.

## Figure 1 · Motion refinement in the wild

[![Pairs skating, a front flip, boxing and barrel surfing](assets/examples.webp)](assets/examples.webp)

The examples follow two skaters through a turn, a gymnast through a front flip, both boxers during a knockdown and a surfer behind a wave.

## Figure 2 · How HMR-GPT works

[![The HMR-GPT observation, refinement and verification process](assets/method.webp)](assets/method.webp)

The agent selects joints and time intervals to edit, then checks the proposed motion against image landmarks, projected joints and contact.

## Figure 3 · Four types of occlusion

[![Baseline and refined poses under four visibility conditions](assets/occlusion.webp)](assets/occlusion.webp)

The four comparisons show self-occlusion, overlap between people, occlusion by an object and a person moving partly out of frame.

## Figure 4 · The Webster front flip

[![A front flip from approach through hand support to recovery](assets/webster.webp)](assets/webster.webp)

The top row shows the poses overlaid on the video. The world-space views below show how the body turns upside down and the hand meets the ground.

## Figure 5 · World trajectories and complex motion

[![Overhead paths and 3D motion for four EMDB-2 sequences, consecutive backflips and a platform dive](assets/motion.webp)](assets/motion.webp)

The first four panels compare walking, skateboarding, a football warm-up and slalom running. The last two show 11 consecutive backflips and a dive from a 10 m platform.

## Video demonstration

[![Barrel surfing from the HMR-GPT demonstration](assets/surfing.jpg)](https://github.com/Lycoris2027/HMR-GPT/raw/refs/heads/main/demo.mp4)

[Download the narrated video (MP4, 2 min 16 s)](https://github.com/Lycoris2027/HMR-GPT/raw/refs/heads/main/demo.mp4)
