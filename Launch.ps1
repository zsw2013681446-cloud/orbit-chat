param([switch]$Preview)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName PresentationFramework
[xml]$markup = @'
<Window xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation" Title="Orbit Chat" WindowStyle="None" WindowStartupLocation="CenterScreen" ResizeMode="NoResize" Background="#030812" Width="960" Height="540">
<Grid ClipToBounds="True">
<Image Name="Sky" Stretch="UniformToFill" RenderTransformOrigin="0.73,0.44"><Image.RenderTransform><ScaleTransform/></Image.RenderTransform></Image>
<StackPanel Name="TitleBlock" HorizontalAlignment="Left" VerticalAlignment="Center" Margin="68,0,0,0">
<TextBlock Text="O R B I T   /   0 1" FontFamily="Consolas" Foreground="#A3E0FF" FontSize="14"/>
<TextBlock Text="BLUESHIFT" FontSize="64" FontWeight="Bold" Foreground="White"/>
<TextBlock Text="&#x84DD;  &#x79FB;    /    &#x8F68; &#x9053; &#x4E4B; &#x5916;" Foreground="#D8EFFF" FontSize="17"/>
<Rectangle Name="Line" Height="3" HorizontalAlignment="Left" Fill="#96EEFF" Margin="0,28,0,0"/>
</StackPanel></Grid></Window>
'@
$window = [Windows.Markup.XamlReader]::Load([Xml.XmlNodeReader]::new($markup))
$window.Width = [Math]::Min(960,[Windows.SystemParameters]::WorkArea.Width*0.92)
$window.Height = $window.Width*9/16
$sky = $window.FindName('Sky')
$sky.Source = [Windows.Media.Imaging.BitmapImage]::new([uri](Join-Path $PSScriptRoot 'Orbit.jpg'))
$timer = [Windows.Threading.DispatcherTimer]::new()
$timer.Interval = [TimeSpan]::FromMilliseconds(2350)
$timer.Add_Tick({ $timer.Stop(); $window.Close() })
$window.Add_ContentRendered({
 $anim = [Windows.Media.Animation.DoubleAnimation]::new(1.45,1.0,[Windows.Duration]::new([TimeSpan]::FromSeconds(2.1)))
 $anim.DecelerationRatio = 1
 $sky.RenderTransform.BeginAnimation([Windows.Media.ScaleTransform]::ScaleXProperty,$anim)
 $sky.RenderTransform.BeginAnimation([Windows.Media.ScaleTransform]::ScaleYProperty,$anim)
 $fade = [Windows.Media.Animation.DoubleAnimation]::new(0.0,1.0,[Windows.Duration]::new([TimeSpan]::FromSeconds(0.9)))
 $window.FindName('TitleBlock').BeginAnimation([Windows.UIElement]::OpacityProperty,$fade)
 $bar = [Windows.Media.Animation.DoubleAnimation]::new(0.0,260.0,[Windows.Duration]::new([TimeSpan]::FromSeconds(2.1)))
 $window.FindName('Line').BeginAnimation([Windows.FrameworkElement]::WidthProperty,$bar)
 $timer.Start()
})
$window.Add_KeyDown({if ($_.Key -eq 'Escape') {$window.Close()}})
if ([Windows.SystemParameters]::ClientAreaAnimation -or $Preview) { $null=$window.ShowDialog() }
$timer.Stop()
if (!$Preview) {
 $app = Get-StartApps | Where-Object { $_.Name -eq 'ChatGPT' -and $_.AppID -match '^OpenAI\.(Codex|ChatGPT)_' } | Select-Object -First 1
 if ($app) { Start-Process explorer.exe -ArgumentList ("shell:AppsFolder\" + $app.AppID) }
 else { Start-Process 'https://chatgpt.com/' }
}
