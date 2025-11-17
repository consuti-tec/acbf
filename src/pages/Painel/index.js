import React from "react";
import { WebView as RNWebView } from "react-native-webview";
import {
  RefreshControl,
  ScrollView,
  BackHandler,
  StyleSheet,
  Platform,
} from "react-native";
import Loading from "../../components/Loading";
import AppConfig from "../../AppConfig";
import BottomBar from "../../components/BottomBar";

const INJECTED_JS = `
  (function() {
    if (typeof document !== 'undefined' && document.body && document.documentElement) {
      window.addEventListener('scroll', function() {
        if (window.ReactNativeWebView) {
          window.ReactNativeWebView.postMessage(JSON.stringify({
            scrollTop: document.documentElement.scrollTop || document.body.scrollTop || 0
          }));
        }
      });
    }
  })();
`;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: Platform.OS === "ios" ? 50 : 0,
  },
  webView: {
    width: "100%",
    flex: 1,
  },
});

export default class WebViewPainel extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      uri: AppConfig.UrlPainel,
      loadingVisible: true,
      isPullToRefreshEnabled: false,
      scrollViewHeight: 0,
      canGoBack: false,
      colorTheme: AppConfig.ColorTheme,
    };
  }

  componentDidMount() {
    BackHandler.addEventListener("hardwareBackPress", this.handleBackButton);
  }

  componentWillUnmount() {
    BackHandler.removeEventListener("hardwareBackPress", this.handleBackButton);
  }

  handleBackButton = () => {
    if (this.webView && this.state.canGoBack) {
      this.webView.goBack();
      return true;
    }
    BackHandler.exitApp();
    return true;
  };

  setWebViewRef = (ref) => {
    this.webView = ref;
  };

  onRefresh = () => {
    if (this.webView) this.webView.reload();
  };

  onNavigationStateChange = (navState) => {
    this.setState({ canGoBack: navState.canGoBack });
  };

  onWebViewMessage = (e) => {
    try {
      const { scrollTop } = JSON.parse(e.nativeEvent.data);
      this.setState({ isPullToRefreshEnabled: scrollTop === 0 });
    } catch {}
  };

  render() {
    const { scrollViewHeight, isPullToRefreshEnabled, colorTheme } = this.state;

    return (
      <>
        <ScrollView
          style={styles.container}
          onLayout={(e) =>
            this.setState({ scrollViewHeight: e.nativeEvent.layout.height })
          }
          contentContainerStyle={styles.contentContainer}
          refreshControl={
            <RefreshControl
              refreshing={false}
              enabled={isPullToRefreshEnabled}
              onRefresh={this.onRefresh}
              tintColor={colorTheme}
              colors={[colorTheme]}
            />
          }
        >
          <Loading loading={this.state.loadingVisible} />
          <RNWebView
            ref={this.setWebViewRef}
            source={{ uri: this.state.uri }}
            style={[styles.webView, { height: scrollViewHeight }]}
            injectedJavaScriptBeforeContentLoaded={INJECTED_JS}
            onNavigationStateChange={this.onNavigationStateChange}
            onMessage={this.onWebViewMessage}
            onLoadStart={() => this.setState({ loadingVisible: true })}
            onLoadEnd={() => this.setState({ loadingVisible: false })}
            userAgent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/99.0.4844.51 Safari/537.36"
            allowsBackForwardNavigationGestures
            onError={() => this.props.navigation.navigate("NetworkError")}
          />
        </ScrollView>
        <BottomBar active="Painel" navigation={this.props.navigation} />
      </>
    );
  }
}
