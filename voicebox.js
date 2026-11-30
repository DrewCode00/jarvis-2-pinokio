module.exports = {
  run: [
    // Voicebox (https://github.com/jamiepine/voicebox): local voice studio JARVIS speaks through.
    // Installs the latest release of the desktop app; its server listens on 127.0.0.1:17493.
    {
      when: "{{platform === 'darwin'}}",
      method: "shell.run",
      params: {
        message: [
          "bash -c 'set -e; ARCH={{arch === \"arm64\" ? \"aarch64\" : \"x64\"}}; URL=$(curl -fsSL https://api.github.com/repos/jamiepine/voicebox/releases/latest | grep -o \"https://[^\\\"]*_${ARCH}.dmg\" | head -1); [ -n \"$URL\" ] || { printf \"Error%s\\n\" \": no Voicebox download found\"; exit 1; }; curl -fL -o voicebox.dmg \"$URL\"; hdiutil attach -nobrowse -quiet -mountpoint vb-mnt voicebox.dmg; rm -rf /Applications/Voicebox.app; cp -R vb-mnt/Voicebox.app /Applications/; hdiutil detach -quiet vb-mnt; rm -f voicebox.dmg; open -g -a Voicebox'",
        ]
      }
    },
    {
      when: "{{platform === 'win32'}}",
      method: "shell.run",
      params: {
        shell: "bash",
        message: [
          "bash -c 'set -e; URL=$(curl -fsSL https://api.github.com/repos/jamiepine/voicebox/releases/latest | grep -o \"https://[^\\\"]*_x64_en-US.msi\" | head -1); curl -fL -o voicebox.msi \"$URL\"; msiexec //i voicebox.msi //passive; rm -f voicebox.msi'",
        ]
      }
    },
    {
      when: "{{platform === 'linux'}}",
      method: "notify",
      params: {
        html: "Voicebox has no Linux app yet. Run its server with Docker (see github.com/jamiepine/voicebox), then restart JARVIS."
      }
    },
    {
      method: "notify",
      params: {
        html: "Voicebox installed. Keep it running and JARVIS will speak through it (first use downloads the Kokoro voice, ~350 MB)."
      }
    }
  ]
}
